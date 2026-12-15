import { MessageCircle } from 'lucide-react'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { whatsappHref } from '../content/site.ts'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'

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
        className="fixed bottom-4 end-4 z-40 grid size-12 place-items-center rounded-full bg-[#128C7E] text-white shadow-lg ring-2 ring-white"
        aria-label="واتساب"
      >
        <MessageCircle className="size-7" />
      </a>
    </div>
  )
}
