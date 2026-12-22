import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { scrollTo } from '../scroll.js'

/** Appears after scrolling down a little, on every page */
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(scrollY > innerHeight * 0.6)
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return <button type="button" className={`to-top ${show ? 'show' : ''}`} onClick={() => scrollTo(0)} aria-label="Back to top" title="Back to top"><ArrowUp size={22} aria-hidden /></button>
}
