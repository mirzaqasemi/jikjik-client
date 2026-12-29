import { access } from 'node:fs/promises'
import { screenshots } from './src/screenshots.ts'

const required = [...new Set([
  ...Object.values(screenshots).flatMap((shot) => [shot.thumbnail, ...shot.variants.map((variant) => variant.src)]),
  'images/jikjik-mascot-atlas.webp', 'images/social-preview.jpg', 'images/jikjik.png',
  'fonts/figtree-latin.woff2', 'fonts/vazirmatn-arabic.woff2',
])]
const missing = []
for (const name of required) {
  try { await access(new URL(`./public/${name}`, import.meta.url)) }
  catch { missing.push(name) }
}
if (missing.length) {
  console.error(`Landing publication blocked: real app screenshots are missing: ${missing.join(', ')}. See landing/docs/assets.md.`)
  process.exitCode = 1
}
