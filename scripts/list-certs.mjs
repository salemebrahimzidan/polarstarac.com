const res = await fetch('https://polarstar-ac.com/%d8%a7%d9%84%d8%b4%d9%87%d8%a7%d8%af%d8%a7%d8%aa-%d9%88-%d8%a7%d9%84%d8%b6%d9%85%d8%a7%d9%86%d8%a7%d8%aa/')
const html = await res.text()
const names = [...html.matchAll(/wp-content\/uploads\/[^"'\\\s]+/g)].map((m) =>
  decodeURIComponent(m[0].split('/').pop().split('?')[0]),
)
console.log([...new Set(names)].filter((n) => !/-\d+x\d+\./.test(n)).join('\n'))
