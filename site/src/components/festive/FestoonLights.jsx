import { useEffect, useId, useRef, useState } from 'react'
import './festive.css'

/** Warm white and soft gold, with an occasional burgundy bulb as the Christmas accent. */
const BULB_COLORS = ['#fff2cf', '#f3c56d', '#fff2cf', '#f3c56d', '#c63a52']

/**
 * A fine string of fairy lights pinned along the top edge of the header, swagging into its top padding.
 * Lives entirely inside the header, so it never covers page content. A pin always sits at the exact
 * centre (even number of swags) so no bulb hangs over the logo's sun.
 * Render inside the (fixed) header. Purely decorative and never takes pointer events.
 */
export default function FestoonLights() {
  const ref = useRef(null)
  const [width, setWidth] = useState(0)
  const id = useId().replace(/:/g, '')

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const mobile = width < 1024 // header's short top row (below lg)
  // Depth budget: the burger/logo start ~10px (mobile) / ~14px (desktop) below the header's top edge.
  const sag = mobile ? 3.2 : 5.5
  const bulbScale = mobile ? 0.62 : 0.82
  const spans = Math.max(2, 2 * Math.round(width / (mobile ? 130 : 240)))
  const span = width / spans
  const stops = mobile ? [0.3, 0.7] : [0.2, 0.5, 0.8]
  const height = Math.ceil(1 + sag + 7.5 * bulbScale)

  let wire = 'M0 1'
  const bulbs = []
  const hooks = []
  for (let s = 0; s < spans; s++) {
    const x0 = s * span
    wire += ` Q${(x0 + span / 2).toFixed(1)} ${1 + sag * 2} ${(x0 + span).toFixed(1)} 1`
    hooks.push(x0)
    for (const t of stops) {
      // point on the quadratic curve (control point centred, so x is linear in t)
      bulbs.push({ x: x0 + span * t, y: 1 + 4 * sag * t * (1 - t), tilt: (0.5 - t) * 2 * (mobile ? 12 : 16) })
    }
  }
  hooks.push(width)

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-x-0"
      style={{ top: 'env(safe-area-inset-top, 0px)', height }}
      aria-hidden="true"
    >
      {width > 0 && (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} focusable="false" style={{ overflow: 'visible' }}>
          <defs>
            <radialGradient id={`${id}-halo`}>
              <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
              <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d={wire} fill="none" stroke="#3b3126" strokeOpacity="0.55" strokeWidth="0.9" />
          {hooks.map((x, i) => (
            <circle key={i} cx={x} cy="1.2" r={mobile ? 1 : 1.2} fill="#c9a45a" />
          ))}
          {bulbs.map((b, i) => {
            const color = BULB_COLORS[i % BULB_COLORS.length]
            const delay = `${((i * 0.21) % 3.6).toFixed(2)}s`
            return (
              <g key={i} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.tilt.toFixed(1)}) scale(${bulbScale})`}>
                <circle className="festive-bulb" cx="0" cy="4.6" r="6.5" fill={`url(#${id}-halo)`} style={{ animationDelay: delay }} />
                <rect x="-1.1" y="-0.3" width="2.2" height="1.9" rx="0.4" fill="#8a6a32" />
                <ellipse className="festive-bulb" cx="0" cy="4.4" rx="1.9" ry="2.8" fill={color} style={{ animationDelay: delay }} />
                <ellipse cx="-0.6" cy="3.6" rx="0.5" ry="0.9" fill="#fff" opacity="0.7" />
              </g>
            )
          })}
        </svg>
      )}
    </div>
  )
}
