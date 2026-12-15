import fs from 'node:fs'
import path from 'node:path'

const names = [
  'SABIC-Emblem-500x281-1.webp',
  'OIP-1.webp',
  'الفنار-600x697-1.webp',
  'كارير.webp',
  'مولر2.webp',
  'اس-كي-ام-1.webp',
  'او-جنرال-1.webp',
  'يورك.webp',
  'خطاب-ضمان-للمراوح-لشركه-الكهرباء_page-0001-scaled.webp',
  'خطاب-ضمان-للمراوح-لشركه-الكهرباء_page-0002-scaled.webp',
  'خطاب-ضمان-للمراوح-لشركه-الكهرباء_page-0003-scaled.webp',
]
const dir = path.resolve('public/images')
for (const name of names) {
  const url = `https://polarstar-ac.com/wp-content/uploads/2026/05/${encodeURIComponent(name)}`
  const res = await fetch(url)
  if (!res.ok) {
    console.log('FAIL', res.status, name)
    continue
  }
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(path.join(dir, name), buf)
  console.log(buf.length, name)
}
