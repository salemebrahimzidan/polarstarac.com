import fs from 'node:fs'
const r = JSON.parse(fs.readFileSync(process.env.TEMP + '/polarstar-lh.json', 'utf8'))
const items = r.audits['color-contrast']?.details?.items || []
for (const item of items.slice(0, 12)) {
  const node = item.node || {}
  console.log('---')
  console.log(node.snippet)
  console.log(node.explanation || item.explanation || '')
}
console.log('count', items.length)
