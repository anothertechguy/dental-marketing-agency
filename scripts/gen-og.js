// Generates the default 1200x630 social-share (Open Graph) image into
// public/og-default.png, so it ships with the build and social scrapers render
// a real branded card. On-brand: ink background, gold hairline frame, Fraunces
// serif wordmark. Regenerate with `npm run gen:og` if branding changes.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { SITE } from '../src/data/content.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const INK = '#141210'
const IVORY = '#FBF8F2'
const GOLD = '#A9822F'
const GOLD_LIGHT = '#D8B45E'

const svg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${INK}"/>
  <rect x="28" y="28" width="1144" height="574" fill="none" stroke="${GOLD}" stroke-opacity="0.5" stroke-width="1.5"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="${GOLD}" stroke-opacity="0.18" stroke-width="1"/>

  <text x="100" y="150" font-family="Georgia, 'Times New Roman', serif" font-size="20" letter-spacing="6"
        fill="${GOLD_LIGHT}" font-weight="700">DENTAL GROWTH — MEASURED IN BOOKED PATIENTS</text>

  <text x="96" y="320" font-family="Georgia, 'Times New Roman', serif" font-size="96" fill="${IVORY}" font-weight="600">
    <tspan>My Million Dollar</tspan>
  </text>
  <text x="96" y="420" font-family="Georgia, 'Times New Roman', serif" font-size="96" fill="${IVORY}" font-weight="600">
    <tspan>Practice<tspan fill="${GOLD_LIGHT}">.</tspan></tspan>
  </text>

  <text x="100" y="510" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#C9C0B2">${SITE.tagline}</text>

  <line x1="100" y1="540" x2="180" y2="540" stroke="${GOLD_LIGHT}" stroke-width="3"/>
</svg>`

const outDir = path.join(root, 'public')
fs.mkdirSync(outDir, { recursive: true })
const outPath = path.join(outDir, 'og-default.png')

await sharp(Buffer.from(svg)).png().toFile(outPath)
console.log('✓ wrote', path.relative(root, outPath), '(1200x630)')
