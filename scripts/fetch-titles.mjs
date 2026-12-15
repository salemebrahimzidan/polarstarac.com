const urls = [
  'https://polarstar-ac.com/central-ac-jeddah/',
  'https://polarstar-ac.com/faq/',
  'https://polarstar-ac.com/ac-repair-jeddah/',
  'https://polarstar-ac.com/%d8%aa%d9%88%d8%b1%d9%8a%d8%af-%d9%88%d8%aa%d8%b1%d9%83%d9%8a%d8%a8/',
  'https://polarstar-ac.com/%d8%a7%d9%84%d8%b5%d9%8a%d8%a7%d9%86%d8%a9-%d8%a7%d9%84%d8%af%d9%88%d8%b1%d9%8a%d8%a9/',
  'https://polarstar-ac.com/%d8%b6%d9%85%d8%a7%d9%86-%d8%b4%d8%a7%d9%85%d9%84-%d9%84%d9%84%d9%85%d9%83%d9%8a%d9%81%d8%a7%d8%aa-%d9%88%d8%a3%d9%86%d8%b8%d9%85%d8%a9-%d8%a7%d9%84%d8%aa%d9%83%d9%8a%d9%8a%d9%81/',
  'https://polarstar-ac.com/central-ac-duct-installation/',
  'https://polarstar-ac.com/hvac-engineering-consulting/',
  'https://polarstar-ac.com/%d8%b4%d8%b1%d9%83%d9%87-%d8%aa%d8%b1%d9%83%d9%8a%d8%a8-%d9%88%d8%b5%d9%8a%d8%a7%d9%86%d9%87-%d8%a7%d9%84%d8%aa%d9%83%d9%8a%d9%8a%d9%81-%d8%a8%d8%ac%d8%af%d8%a9/',
  'https://polarstar-ac.com/%d8%aa%d9%88%d8%b1%d9%8a%d8%af-%d9%88%d8%aa%d8%b1%d9%83%d9%8a%d8%a8-%d8%a7%d9%86%d8%b8%d9%85%d9%87-vrf-%d8%b3%d9%8a%d8%b3%d8%aa%d9%85-%d9%84%d9%84%d9%85%d8%b4%d8%a7%d8%b1%d9%8a%d8%b9-%d9%81%d9%8a/',
  'https://polarstar-ac.com/%d8%a7%d9%84%d8%b4%d9%87%d8%a7%d8%af%d8%a7%d8%aa-%d9%88-%d8%a7%d9%84%d8%b6%d9%85%d8%a7%d9%86%d8%a7%d8%aa/',
]

for (const url of urls) {
  const res = await fetch(url)
  const html = await res.text()
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? ''
  const imgs = [...html.matchAll(/https:\/\/polarstar-ac\.com\/wp-content\/uploads\/[^"\\\s]+/g)]
    .map((m) => decodeURIComponent(m[0].split('/').pop()))
    .filter((name) => !/-\d+x\d+\./.test(name))
  const unique = [...new Set(imgs)].slice(0, 8)
  console.log('\n' + decodeURIComponent(url.replace('https://polarstar-ac.com', '')))
  console.log(title)
  console.log(unique.join(' | '))
}
