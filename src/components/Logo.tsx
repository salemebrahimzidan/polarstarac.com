import { Link } from 'react-router-dom'
import { useLocalized } from '../i18n/context.tsx'

export function Logo({ light = false }: { light?: boolean }) {
  const { company } = useLocalized()
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3">
      <img
        src="/logo.png"
        alt=""
        width={520}
        height={520}
        className="size-10 shrink-0 rounded-xl sm:size-12"
      />
      <span className="min-w-0">
        <span className={`block text-[13px] font-extrabold leading-5 sm:text-sm ${light ? 'text-white' : 'text-ink'}`}>{company.name}</span>
        <span className={`block text-[11px] font-semibold tracking-[0.08em] ${light ? 'ice' : 'text-gold'}`}>{company.english}</span>
      </span>
    </Link>
  )
}
