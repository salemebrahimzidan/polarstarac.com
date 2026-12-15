import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const dir = path.resolve('public/images')
const files = fs.readdirSync(dir).filter((name) => /\.(webp|png|jpe?g)$/i.test(name))
let saved = 0
for (const name of files) {
  const file = path.join(dir, name)
  const before = fs.statSync(file).size
  if (before < 120_000) continue
  const image = sharp(file, { failOn: 'none' })
  const meta = await image.metadata()
  const width = Math.min(meta.width || 1600, 1600)
  const buffer = await image.rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 72 }).toBuffer()
  if (buffer.length < before) {
    const dest = path.join(dir, name.replace(/\.webp$/i, '.opt.webp'))
    fs.writeFileSync(dest, buffer)
    saved += before - buffer.length
    console.log(name, before, '->', buffer.length)
  }
}
console.log('saved bytes', saved)
