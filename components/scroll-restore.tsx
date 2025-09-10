"use client"

import { useEffect } from "react"

export function ScrollRestore() {
  useEffect(() => {
    // Restore scroll position after page load
    const savedScrollPosition = sessionStorage.getItem('scrollPosition')
    if (savedScrollPosition) {
      // Use setTimeout to ensure the page is fully rendered
      setTimeout(() => {
        window.scrollTo(0, parseInt(savedScrollPosition))
        // Clear the saved position after restoring
        sessionStorage.removeItem('scrollPosition')
      }, 100)
    }
  }, [])

  return null
}
