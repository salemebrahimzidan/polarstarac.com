import fs from 'node:fs'
import path from 'node:path'

const files = [
  '2026/06/DIV-18.webp',
  '2026/04/Background.webp',
  '2026/04/Background-1.webp',
  '2026/04/Background-2.webp',
  '2026/04/Background-3.webp',
  '2026/04/OverlayBorderShadow.webp',
  '2026/04/silk.webp',
  '2026/04/Rectangle-28.webp',
  '2026/04/Group-1707480453.webp',
  '2026/04/Group-1707480554-scaled.webp',
  '2026/04/Group-1707480540-scaled.webp',
  '2026/04/Group-1707480541-scaled.webp',
  '2026/04/Group-1707480542.webp',
  '2026/04/Group-1707480543.webp',
  '2026/04/Group-1707480544.webp',
  '2026/04/Group-1707480545.webp',
  '2026/04/Group-1707480546.webp',
  '2026/04/Group-1707480548-1.webp',
  '2026/04/Group-1707480549-1.webp',
  '2026/04/Group-1707480550-1.webp',
  '2026/04/Group-1707480551-1.webp',
  '2026/04/أعمال-أنظمة-التكييف-المركزي-المتكاملة.webp',
  '2026/04/partner-1-10.webp',
  '2026/04/partner-3-8.webp',
  '2026/04/partner-8-2.webp',
  '2026/04/partner-9-2.webp',
  '2026/04/partner-10-1.webp',
  '2026/04/partner-12-1.webp',
  '2026/04/partner-13-1.webp',
  '2026/04/partner-14-2.webp',
  '2026/04/partner-15-2.webp',
  '2026/04/partner-16-2.webp',
  '2026/04/partner-17-2.webp',
  '2026/04/partner-18-2.webp',
  '2026/04/partner-20-2.webp',
  '2026/04/partner-21-1.webp',
  '2026/04/partner-23-1.webp',
  '2026/04/partner-24-1.webp',
  '2026/04/partner-25-1.webp',
  '2026/04/partner-28-1.webp',
  '2026/04/partner-29-1.webp',
  '2026/04/partner-31-2.webp',
  '2026/04/partner-32-1.webp',
  '2026/04/partner-37-1.webp',
]

const dir = path.resolve('public/images')
fs.mkdirSync(dir, { recursive: true })

let ok = 0
for (const file of files) {
  const name = decodeURIComponent(file.split('/').pop())
  const dest = path.join(dir, name)
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
    ok++
    continue
  }
  const url = `https://polarstar-ac.com/wp-content/uploads/${file}`
  const res = await fetch(url)
  if (!res.ok) {
    console.log('FAIL', res.status, name)
    continue
  }
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(dest, buf)
  ok++
  console.log(buf.length, name)
}
console.log('saved', ok, 'of', files.length)
