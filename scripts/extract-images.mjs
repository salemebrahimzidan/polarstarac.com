import fs from 'node:fs'

const html = fs.readFileSync(process.env.TEMP + '/ps-home.html', 'utf8')
const tags = html.match(/<img\b[^>]*>/gi) ?? []
const rows = []
for (const tag of tags) {
  const src = tag.match(/data-src="([^"]+)"/)?.[1] || tag.match(/\ssrc="([^"]+)"/)?.[1] || ''
  const alt = tag.match(/alt="([^"]*)"/)?.[1] || ''
  if (!src.includes('wp-content/uploads')) continue
  if (/-\d+x\d+\./.test(src)) continue
  rows.push(`${alt} | ${decodeURIComponent(src.split('/').pop())}`)
}
console.log(rows.join('\n'))
console.log('TOTAL', rows.length)
