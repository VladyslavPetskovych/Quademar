import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Meta Pixel helpers for the SPA. The base code + first PageView live in index.html;
 * this adds what a single-page app misses:
 *  - PageView on every client-side route change (skips the first render, already counted)
 *  - InitiateCheckout when a visitor clicks any link to the RoomCloud booking engine
 * Renders nothing; safe during prerender (effects don't run on the server).
 */
const BOOKING_HOST = 'booking.roomcloud.net'

function track(event, params) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', event, params)
  }
}

export default function MetaPixelTracker() {
  const location = useLocation()
  const isFirst = useRef(true)

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    track('PageView')
  }, [location.pathname])

  useEffect(() => {
    function onClick(e) {
      const link = e.target instanceof Element ? e.target.closest('a[href]') : null
      if (link && link.href.includes(BOOKING_HOST)) {
        track('InitiateCheckout', { content_name: 'RoomCloud booking', currency: 'EUR' })
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
