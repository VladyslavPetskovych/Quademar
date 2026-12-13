import './festive.css'

/** Holly leaf pointing right from 0,0: three spikes per side. */
const LEAF =
  'M0 0 Q1.3 -1.9 2.6 -2.1 L3.5 -3.3 L4.5 -2.3 Q5.2 -2.6 5.9 -2.5 L6.8 -3.5 L7.6 -2.3 Q8.4 -2.1 9.1 -1.9 L10.2 -2.4 L10.3 -1.2 Q11 -0.6 11.8 0 Q11 0.6 10.3 1.2 L10.2 2.4 L9.1 1.9 Q8.4 2.1 7.6 2.3 L6.8 3.5 L5.9 2.5 Q5.2 2.6 4.5 2.3 L3.5 3.3 L2.6 2.1 Q1.3 1.9 0 0 Z'

function Leaf({ transform }) {
  return (
    <g transform={transform}>
      <path d={LEAF} fill="#2f7a5c" stroke="#e0b872" strokeWidth="0.45" strokeLinejoin="round" />
      <path d="M0.4 0 L10.6 0" stroke="#9fd3b6" strokeWidth="0.45" strokeLinecap="round" opacity="0.75" />
    </g>
  )
}

/** Holly sprig tucked on the top-left corner of the Book Now button. Parent must be `relative`. */
export default function HollySprig() {
  return (
    <svg
      className="festive-holly pointer-events-none absolute"
      viewBox="0 0 26 18"
      aria-hidden="true"
      focusable="false"
      style={{ overflow: 'visible' }}
    >
      <Leaf transform="translate(12.4 10.4) rotate(-158)" />
      <Leaf transform="translate(13.6 10.4) rotate(-24)" />
      {[
        [11.6, 11.4],
        [14.4, 11.6],
        [13, 9.2],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="1.75" fill="#b3213b" stroke="#6f1222" strokeWidth="0.35" />
          <circle cx={cx - 0.55} cy={cy - 0.6} r="0.5" fill="#fff" opacity="0.7" />
        </g>
      ))}
    </svg>
  )
}
