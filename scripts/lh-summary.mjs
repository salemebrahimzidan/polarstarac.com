import fs from 'node:fs'
const r = JSON.parse(fs.readFileSync(process.env.TEMP + '/polarstar-lh.json', 'utf8'))
const el = r.audits['largest-contentful-paint-element']
console.log('LCP node', JSON.stringify(el?.details?.items?.[0]?.node || el?.details || null).slice(0, 800))
for (const id of ['unused-javascript', 'render-blocking-resources', 'modern-image-formats', 'uses-responsive-images', 'offscreen-images', 'total-byte-weight', 'bootup-time', 'mainthread-work-breakdown']) {
  const a = r.audits[id]
  if (!a) continue
  console.log(id, a.score, a.displayValue || '')
}
