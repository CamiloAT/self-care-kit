import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Restores the scroll position on route changes.
 * If the target URL has a hash (`#contents`), scrolls to that element;
 * otherwise returns to the top of the page.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }

    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default ScrollToTop
