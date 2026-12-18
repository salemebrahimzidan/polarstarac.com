import { MessageCircle } from 'lucide-react'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { whatsappHref } from '../content/site.ts'
import { useCopy } from '../i18n/context.tsx'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'

export function Layout() {
  const { pathname } = useLocation()
  const copy = useCopy()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <a
        href={whatsappHref(copy.home.whatsapp)}
        className="float-in fixed bottom-4 end-4 z-40 grid size-12 place-items-center rounded-full bg-[#128C7E] text-white shadow-lg ring-2 ring-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        aria-label={copy.actions.whatsapp}
      >
        <MessageCircle className="size-7" />
      </a>
    </div>
  )
}
