/**
 * Generates stable 1200×630 social/OG images for the suites listing, each room, the golf
 * escape page, and the Christmas basket page into `public/og/`, so crawlers and link previews get a unique, cacheable image per
 * page (the SPA + prerender reference these via `roomOgImagePath` / `SUITES_OG_IMAGE_PATH` /
 * `GOLF_OG_IMAGE_PATH`).
 *
 *   node scripts/generate-og-images.mjs
 *
 * Runs in `npm run build` before `vite build` so the output is copied into `dist/`.
 * Dimensions must match `SEO_OG_IMAGE` (1200×630) declared in `src/config/site.js`.
 */
import { mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = dirname(fileURLToPath(import.meta.url))
const siteRoot = join(__dirname, '..')
const assetsDir = join(siteRoot, 'src/assets/suites')
const outDir = join(siteRoot, 'public/og')
const roomsOutDir = join(outDir, 'rooms')

const OG_WIDTH = 1200
const OG_HEIGHT = 630

/** Representative source photo per room (relative to `src/assets/suites`). */
const ROOM_SOURCES = {
  presidential: 'presidential/501A0809.JPG',
  family: 'family/501A0720.JPG',
  junior: 'junior/501A0604.JPG',
  'standard-view-double': 'standard-view-double/501A0670.JPG',
  'standard-partial-double': 'standard-partial-double/501A0534.JPG',
}

/** Hero image for the `/suites-rooms` listing card. */
const SUITES_SOURCE = 'presidential/501A0809.JPG'

/** Hero image for `/moments/golf` (absolute — lives outside `src/assets/suites`). */
const GOLF_SOURCE = join(siteRoot, 'src/assets/moments/golf/course-sunset.webp')

/** Three portrait photos side by side for `/christmas` (phone shots are too narrow to crop wide). */
const CHRISTMAS_SOURCES = ['main-dinner-768', 'tree-table-1440', 'kovbasa-1440'].map((name) =>
  join(siteRoot, `src/assets/christmas/${name}.webp`),
)

async function writeOg(sourceRel, outPath) {
  const input = resolve(assetsDir, sourceRel)
  await sharp(input)
    .rotate()
    .resize(OG_WIDTH, OG_HEIGHT, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toFile(outPath)
}

async function writeOgTriptych(sources, outPath) {
  const width = OG_WIDTH / sources.length
  const panels = await Promise.all(
    sources.map((src) => sharp(src).resize(width, OG_HEIGHT, { fit: 'cover', position: 'south' }).toBuffer()),
  )
  await sharp({ create: { width: OG_WIDTH, height: OG_HEIGHT, channels: 3, background: '#062c26' } })
    .composite(panels.map((input, i) => ({ input, left: i * width, top: 0 })))
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toFile(outPath)
}

mkdirSync(roomsOutDir, { recursive: true })

await writeOg(SUITES_SOURCE, join(outDir, 'suites-rooms.jpg'))
await writeOg(GOLF_SOURCE, join(outDir, 'golf.jpg'))
await writeOgTriptych(CHRISTMAS_SOURCES, join(outDir, 'christmas.jpg'))

let count = 0
for (const [slug, sourceRel] of Object.entries(ROOM_SOURCES)) {
  await writeOg(sourceRel, join(roomsOutDir, `${slug}.jpg`))
  count += 1
}

console.log(`Generated OG images: 1 listing + ${count} rooms + golf + christmas → public/og (${OG_WIDTH}×${OG_HEIGHT})`)
