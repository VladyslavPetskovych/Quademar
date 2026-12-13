import './festive.css'

/** Four-point sparkle centred on 0,0 with radius 1. */
const SPARKLE =
  'M0 -1 C0.1 -0.1 0.1 -0.1 1 0 C0.1 0.1 0.1 0.1 0 1 C-0.1 0.1 -0.1 0.1 -1 0 C-0.1 -0.1 -0.1 -0.1 0 -1 Z'

/**
 * Sparkles around the sun of the logotype, in logo coordinates (the SVG logo is 929×428).
 * The overlay uses the same viewBox + "meet" as the <img>'s object-contain, so points line up exactly.
 * [x, y, radius]
 */
const SPARKLES = [
  [312, 46, 50],
  [628, 24, 38],
  [692, 116, 28],
  [252, 124, 28],
]

/** Twinkling gold sparkles around the logo's sun. Parent (the logo link) must be `relative`. */
export default function LogoSparkles() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 929 428"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      style={{ overflow: 'visible' }}
    >
      {SPARKLES.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${r})`}>
          <path
            className="festive-sparkle"
            d={SPARKLE}
            fill="#e8c27a"
            style={{ animationDelay: `${(i * 0.85).toFixed(2)}s` }}
          />
        </g>
      ))}
    </svg>
  )
}
