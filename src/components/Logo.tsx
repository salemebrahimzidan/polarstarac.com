import { Link } from 'react-router-dom'
import { useLocalized } from '../i18n/context.tsx'

export function Logo({ light = false }: { light?: boolean }) {
  const { company } = useLocalized()
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3">
      <img src="/logo.png" alt="" width={520} height={520} className="size-12 shrink-0 rounded-lg" />
      <span className="min-w-0">
        <span className={`block truncate text-sm font-extrabold leading-5 ${light ? 'text-white' : 'text-ink'}`}>{company.short}</span>
        <span className={`block text-[11px] font-semibold tracking-[0.08em] ${light ? 'ice' : 'text-gold'}`}>{company.english}</span>
      </span>
    </Link>
  )
}
