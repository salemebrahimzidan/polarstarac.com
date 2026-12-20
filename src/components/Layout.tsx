import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { whatsappHref } from '../content/site.ts'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import { WhatsAppIcon } from './SocialIcons.tsx'

export function Layout() {
  const { pathname } = useLocation()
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
        href={whatsappHref('مرحبًا، أرغب بالتواصل مع شركة بولار ستار')}
        className="fixed bottom-4 end-4 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#20bd5a]"
        aria-label="واتساب"
      >
        <WhatsAppIcon className="size-8" />
      </a>
    </div>
  )
}
