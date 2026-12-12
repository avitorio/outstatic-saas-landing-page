#!/usr/bin/env node
/**
 * Renders the sample SVG artwork to raster files, because most social networks don't
 * accept SVG for og:image and iOS wants a PNG home screen icon:
 *
 *   public/images/cover-*.svg    -> cover-*.jpg          (1200×630, blog post covers)
 *   public/images/og-default.svg -> og-default.png       (1200×630, default social card)
 *   public/favicon.svg           -> apple-touch-icon.png (180×180, also the JSON-LD logo)
 *
 * Only needed if you edit those SVGs. Images you upload through Outstatic are used as-is.
 *
 *   npm run images
 */
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const publicDir = fileURLToPath(new URL('../public/', import.meta.url))
const imagesDir = join(publicDir, 'images')
const kb = (size) => `${Math.round(size / 1024)} KB`

for (const file of readdirSync(imagesDir).filter((name) => /^(cover-.+|og-default)\.svg$/.test(name))) {
  const input = join(imagesDir, file)
  const asPng = file === 'og-default.svg'
  const output = input.replace(/\.svg$/, asPng ? '.png' : '.jpg')
  // Render at 2× and downscale for smoother edges.
  const image = sharp(input, { density: 144 }).resize(1200, 630)
  const { size } = await (asPng
    ? image.png({ compressionLevel: 9, palette: true, quality: 90 })
    : image.jpeg({ quality: 82, mozjpeg: true })
  ).toFile(output)
  console.log(`images/${file} -> ${output.slice(imagesDir.length + 1)} (${kb(size)})`)
}

// The rounded corners of the favicon would turn black on iOS, so fill them with the
// background color: iOS applies its own rounded mask.
const { size } = await sharp(join(publicDir, 'favicon.svg'), { density: 1200 })
  .resize(180, 180)
  .flatten({ background: '#4f46e5' })
  .png({ compressionLevel: 9 })
  .toFile(join(publicDir, 'apple-touch-icon.png'))
console.log(`favicon.svg -> apple-touch-icon.png (${kb(size)})`)
