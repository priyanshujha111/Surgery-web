import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const CANONICAL_ORIGIN = 'https://surgerycoursess.com'

// Keeps one <link rel="canonical"> in <head> pointing at the current route.
// pathname never includes the query string or hash; trailing slashes are dropped except on Home.
export function useCanonical() {
  const { pathname } = useLocation()

  useEffect(() => {
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = CANONICAL_ORIGIN + (pathname.replace(/\/+$/, '') || '/')
  }, [pathname])
}
