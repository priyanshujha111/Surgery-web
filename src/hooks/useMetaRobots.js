import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Sets <meta name="robots" content="index, follow"> in <head> while an indexable page is shown.
// The tag is removed on leaving, so it never sits next to the noindex tag that some pages
// render themselves (404, legal pages, sitemap). Pass false to set nothing.
export function useMetaRobots(indexable = true) {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!indexable) return
    let meta = document.head.querySelector('meta[name="robots"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'robots'
      document.head.appendChild(meta)
    }
    meta.content = 'index, follow'
    return () => meta.remove()
  }, [pathname, indexable])
}
