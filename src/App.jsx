import { useEffect, useLayoutEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { MessageCircle } from 'lucide-react'
import { company } from './data.js'
import { catalog } from './catalog.js'
import { prefersReduced } from './three/kit.js'
import { getLenis, scrollTo, setLenis } from './scroll.js'
import Preloader from './components/Preloader.jsx'
import BackToTop from './components/BackToTop.jsx'
import Header from './components/Header.jsx'
import Footer from './sections/Footer.jsx'
import Home from './pages/Home.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import ClientsPage from './pages/ClientsPage.jsx'
import CareersPage from './pages/CareersPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const { pathname, hash } = useLocation()
  const isHome = pathname === '/' || pathname === '/index.html'
  const [ready, setReady] = useState(!isHome) // the 3D loader shows once, only when the visit starts on Home

  useEffect(() => {
    if (prefersReduced()) return
    const lenis = new Lenis({ lerp: 0.11 })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = t => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); lenis.destroy(); setLenis(null) }
  }, [])

  // every page opens at the top, or at the section named after the #
  useLayoutEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
  }, [pathname])
  useEffect(() => {
    const t = setTimeout(() => {
      getLenis()?.resize(); ScrollTrigger.refresh()
      if (hash && document.querySelector(hash)) scrollTo(hash)
    }, 80)
    return () => clearTimeout(t)
  }, [pathname, hash])

  useEffect(() => { document.fonts.ready.then(() => ScrollTrigger.refresh()) }, [])

  return (
    <>
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById(isHome ? 'about' : 'main').scrollIntoView() }}>Skip to content</a>
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Home />} />
          <Route path="/about-us.html" element={<AboutPage />} />
          <Route path="/gallery.html" element={<GalleryPage />} />
          <Route path="/clients.html" element={<ClientsPage />} />
          <Route path="/careers.html" element={<CareersPage />} />
          <Route path="/contact-us.html" element={<ContactPage />} />
          {catalog.map(p => <Route key={p.slug} path={`/${p.page}`} element={<ProductPage slug={p.slug} />} />)}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer short={pathname === '/contact-us.html'} />
      <div className="float">
        <BackToTop />
        <a className="wa" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
          <MessageCircle size={20} /><span>WhatsApp</span>
        </a>
      </div>
    </>
  )
}
