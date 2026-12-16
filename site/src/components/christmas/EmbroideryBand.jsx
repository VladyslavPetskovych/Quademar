const RED = '#a3182f'
const DARK = '#3d1519'
const TILE = 26 // stitches across one repeat
const ROWS = 23
const STITCH = 3 // px

/** Colour of one stitch: nested rhombs with small dark diamonds between them, framed by two borders. */
function stitchAt(col, row) {
  const x = Math.abs(col - TILE / 2)
  const y = Math.abs(row - (ROWS - 1) / 2)
  if (y === 11) return col % 2 === 0 ? DARK : null
  if (y === 9) return RED
  if (y > 7) return null

  const rhomb = x + y
  if (rhomb <= 1 || rhomb === 3 || rhomb === 6 || rhomb === 7) return RED
  const between = TILE / 2 - x + y
  if (between <= 1 || between === 3) return DARK
  // Little hooks where neighbouring rhombs leave a gap, as on the woven runner.
  if (y === 6 && (x === 9 || x === 11)) return RED
  if (y === 7 && x >= 9 && x <= 11) return RED
  return null
}

function buildTile() {
  const paths = { [RED]: '', [DARK]: '' }
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < TILE; col++) {
      const color = stitchAt(col, row)
      if (color) paths[color] += `M${col} ${row}h1v1h-1z`
    }
  }
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE * STITCH}" height="${ROWS * STITCH}" viewBox="0 0 ${TILE} ${ROWS}" shape-rendering="crispEdges">` +
    `<path fill="${RED}" d="${paths[RED]}"/><path fill="${DARK}" d="${paths[DARK]}"/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const TILE_IMAGE = buildTile()

/** Cross-stitch border modelled on the rushnyk runner from the photos. Purely decorative. */
export default function EmbroideryBand({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full bg-center bg-repeat-x ${className}`}
      style={{ height: ROWS * STITCH, backgroundImage: TILE_IMAGE }}
    />
  )
}
