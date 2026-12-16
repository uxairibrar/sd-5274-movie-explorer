/**
 * Generates one SVG placeholder poster per movie in the mock dataset into `public/posters/`.
 * Run once after changing the dataset: `npm run generate:posters`, then commit the files.
 */
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { movies } from '../src/api/mock/movies.ts'

const WIDTH = 400
const HEIGHT = 600
const FONT_SIZE = 38
const LINE_HEIGHT = 46
const MAX_LINE_LENGTH = 16

const outputDir = fileURLToPath(new URL('../public/posters/', import.meta.url))

/** Escapes text for use inside SVG markup. */
function escapeXml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

/** Picks a stable hue (0–359) from the movie ID, so a poster keeps its colour between runs. */
function hueFromId(id: string): number {
  let hash = 0
  for (const char of id) {
    hash = (hash * 31 + char.charCodeAt(0)) % 360
  }
  return hash
}

/** Splits a title into lines of at most `MAX_LINE_LENGTH` characters, breaking at spaces. */
function wrapTitle(title: string): string[] {
  const lines: string[] = []
  let current = ''
  for (const word of title.split(' ')) {
    const candidate = current ? `${current} ${word}` : word
    if (candidate.length > MAX_LINE_LENGTH && current) {
      lines.push(current)
      current = word
    } else {
      current = candidate
    }
  }
  if (current) lines.push(current)
  return lines
}

/** Builds the SVG markup for one poster: title and year on a coloured gradient. */
function createPoster(id: string, title: string, year: string): string {
  const hue = hueFromId(id)
  const lines = wrapTitle(title)
  const firstLineY = HEIGHT / 2 - ((lines.length - 1) * LINE_HEIGHT) / 2
  const titleLines = lines
    .map(
      (line, index) =>
        `    <tspan x="${WIDTH / 2}" y="${firstLineY + index * LINE_HEIGHT}">${escapeXml(line)}</tspan>`,
    )
    .join('\n')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="hsl(${hue}, 45%, 32%)"/>
      <stop offset="1" stop-color="hsl(${hue}, 50%, 14%)"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)"/>
  <rect x="24" y="24" width="${WIDTH - 48}" height="${HEIGHT - 48}" fill="none" stroke="hsl(${hue}, 60%, 75%)" stroke-opacity="0.5" stroke-width="2"/>
  <text text-anchor="middle" dominant-baseline="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="${FONT_SIZE}" font-weight="700">
${titleLines}
  </text>
  <text x="${WIDTH / 2}" y="${HEIGHT - 64}" text-anchor="middle" fill="hsl(${hue}, 60%, 85%)" font-family="system-ui, sans-serif" font-size="28">${year}</text>
</svg>
`
}

for (const movie of movies) {
  const year = movie.releaseDate.slice(0, 4)
  writeFileSync(`${outputDir}${movie.id}.svg`, createPoster(movie.id, movie.title, year))
}

console.log(`Generated ${movies.length} posters in ${outputDir}`)
