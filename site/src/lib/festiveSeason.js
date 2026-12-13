import { useEffect, useState } from 'react'

/**
 * Festive (Christmas) decorations window: 1 December – 14 January inclusive, visitor's local date.
 * The single source of truth for every seasonal decoration on the site.
 */
export function isFestiveSeason(date = new Date()) {
  const month = date.getMonth() // 0 = Jan, 11 = Dec
  return month === 11 || (month === 0 && date.getDate() <= 14)
}

/**
 * `true` only on the client during the festive window.
 * Starts `false` so prerendered HTML (built on any date) never bakes decorations in;
 * the visitor's own date decides after mount.
 */
export function useFestiveSeason() {
  const [festive, setFestive] = useState(false)
  useEffect(() => {
    setFestive(isFestiveSeason())
  }, [])
  return festive
}
