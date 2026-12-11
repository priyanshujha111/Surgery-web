import { useEffect, useState } from 'react'

export const HOSPITALS_API_URL = 'https://24x7.medicalglobalacademy.com/api/hospitals'

// Give up after this long, so a hanging request hides the section instead of leaving the
// loading skeleton on screen forever.
const TIMEOUT_MS = 10000

// Response shape (checked 11 Dec 2026):
//   { status: true, data: [{ name, location, logo }] }
// `logo` is an absolute URL or null. Only name and logo are used on this site.
const isUsableUrl = (value) => typeof value === 'string' && /^https?:\/\//i.test(value.trim())

// The one place an API record is turned into what the UI uses. Only name and logo are copied,
// so no other field (location, etc.) can reach a component.
function mapHospital(item) {
  return {
    name: String(item?.name ?? '').replace(/\s+/g, ' ').trim(),
    logo: isUsableUrl(item?.logo) ? item.logo.trim() : null,
  }
}

// One request per page load. A failed request is dropped from the cache and the error
// rethrown, so a retry (or the next page that asks) fetches again.
let cached = null
let resolved = null // the finished list, so a later mount renders it without a skeleton

export function loadHospitals({ force = false } = {}) {
  if (force) {
    cached = null
    resolved = null
  }
  if (!cached) {
    const signal = typeof AbortSignal?.timeout === 'function' ? AbortSignal.timeout(TIMEOUT_MS) : undefined
    cached = fetch(HOSPITALS_API_URL, { headers: { Accept: 'application/json' }, signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : []
        // Drop entries without a name; keep the API order. Duplicate names are shown once.
        const seen = new Set()
        const hospitals = list.map(mapHospital).filter((h) => {
          const key = h.name.toLowerCase()
          if (!key || seen.has(key)) return false
          seen.add(key)
          return true
        })
        if (import.meta.env.DEV) {
          const noLogo = hospitals.filter((h) => !h.logo).length
          console.info(`[hospitals] ${hospitals.length} hospitals from the API (${noLogo} without a logo)`)
        }
        resolved = hospitals
        return hospitals
      })
      .catch((err) => {
        cached = null
        throw err
      })
  }
  return cached
}

const initialState = () =>
  resolved
    ? { status: 'ready', hospitals: resolved, error: null }
    : { status: 'loading', hospitals: [], error: null }

// For pages: { status: 'loading' | 'ready' | 'error', hospitals: [{ name, logo }], error, retry }
export function useHospitals() {
  const [state, setState] = useState(initialState)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    loadHospitals({ force: attempt > 0 })
      .then((hospitals) => {
        if (active) setState({ status: 'ready', hospitals, error: null })
      })
      .catch((error) => {
        if (!active) return
        console.error('Could not load the hospital list:', error.message)
        setState({ status: 'error', hospitals: [], error })
      })
    return () => {
      active = false
    }
  }, [attempt])

  const retry = () => {
    setState({ status: 'loading', hospitals: [], error: null })
    setAttempt((a) => a + 1)
  }

  return { ...state, retry }
}
