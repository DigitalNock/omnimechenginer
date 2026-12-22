import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check, ChevronDown, ChevronLeft, ChevronRight, Phone } from 'lucide-react'
import { company, ranges } from '../data.js'
import { bySlug, catalog } from '../catalog.js'
import { enquire } from '../scroll.js'
import Banner from '../components/Banner.jsx'
import Lightbox from '../components/Lightbox.jsx'

/* One design for every product. The words come from products.js */
export default function ProductPage({ slug }) {
  const p = bySlug(slug), i = catalog.indexOf(p), n = catalog.length
  const prev = catalog[(i - 1 + n) % n], next = catalog[(i + 1) % n]
  const [big, setBig] = useState(null)
  const go = useNavigate()
  return (
    <>
      <Banner title={p.name} trail={[p.range]} image={`home-media/banners/${p.slug}.jpg`} />
      <div className="product">
        <aside className="side" aria-label="All products">
          <h2>Our products</h2>
          {ranges.map(r => (
            <details key={r.title + (r.title === p.range)} open={r.title === p.range}>
              <summary>{r.title}<ChevronDown size={18} aria-hidden /></summary>
              <ul>{r.items.map(([name, page]) => <li key={page}><Link to={`/${page}`} aria-current={page === p.page ? 'page' : undefined}>{name}</Link></li>)}</ul>
            </details>
          ))}
          <div className="side-call"><p>Not sure which one you need?</p><a href={`tel:+91${company.phones[0]}`}><Phone size={17} aria-hidden /> +91 {company.phones[0]}</a></div>
        </aside>
        <label className="side-select">Choose a product
          <select value={p.page} onChange={e => go(`/${e.target.value}`)}>
            {ranges.map(r => <optgroup key={r.title} label={r.title}>{r.items.map(([name, page]) => <option key={page} value={page}>{name}</option>)}</optgroup>)}
          </select>
        </label>

        <article className="detail" key={slug}>
          <div className="detail-top">
            <button className="detail-pic" onClick={() => setBig(0)} aria-label={`See ${p.name} larger`}><img src={p.images[0]} alt={p.name} width="1200" height="900" /></button>
            <div className="detail-text">
              <h2>{p.name}</h2>
              <p>{p.intro}</p>
              <div className="row">
                <button className="btn btn-red" onClick={() => enquire(p.name)}>Get a quote</button>
                <a className="btn btn-out" href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hello, I would like to know more about: ${p.name}`)}`} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
              </div>
            </div>
          </div>
          <div className="detail-more">
            <section><h3>What you get</h3><ul className="ticks">{p.points.map(t => <li key={t}><Check size={20} aria-hidden />{t}</li>)}</ul></section>
            <section><h3>Where it is used</h3><ul className="tags-list">{p.uses.map(t => <li key={t}>{t}</li>)}</ul></section>
          </div>
          <Carousel product={p} onOpen={setBig} />
          <nav className="pager" aria-label="More products">
            <Link to={`/${prev.page}`}><ChevronLeft aria-hidden /><span><small>Previous</small>{prev.name}</span></Link>
            <Link to={`/${next.page}`}><span><small>Next</small>{next.name}</span><ChevronRight aria-hidden /></Link>
          </nav>
        </article>
      </div>
      <Lightbox items={p.images.map(src => ({ src, name: p.name }))} at={big} setAt={setBig} />
    </>
  )
}

function Carousel({ product, onOpen }) {
  const track = useRef()
  const [at, setAt] = useState(0)
  const { images, name } = product
  useEffect(() => {
    // the slide nearest the middle is the active one
    const t = track.current
    const f = () => {
      const mid = t.scrollLeft + t.clientWidth / 2
      let best = 0, d = 1e9
      ;[...t.children].forEach((c, i) => { const x = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (x < d) { d = x; best = i } })
      setAt(best)
    }
    t.addEventListener('scroll', f, { passive: true }); f()
    return () => t.removeEventListener('scroll', f)
  }, [])
  const show = i => {
    const t = track.current, c = t.children[(i + images.length) % images.length]
    t.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - t.clientWidth / 2, behavior: 'smooth' })
  }
  return (
    <section className="carousel" aria-label={`Pictures of ${name}`}>
      <div className="carousel-head"><h3>More pictures</h3>
        <button className="round" onClick={() => show(at - 1)} aria-label="Previous picture"><ChevronLeft /></button>
        <button className="round" onClick={() => show(at + 1)} aria-label="Next picture"><ChevronRight /></button>
      </div>
      <div className="carousel-track" ref={track}>
        {images.map((src, i) => <button key={src} className={i === at ? 'on' : ''} onClick={() => (i === at ? onOpen(i) : show(i))} aria-label={`Picture ${i + 1} of ${images.length}`}><img src={src} alt="" width="1200" height="900" /></button>)}
      </div>
      <div className="thumbs">
        {images.map((src, i) => <button key={src} className={i === at ? 'on' : ''} onClick={() => show(i)} aria-label={`Show picture ${i + 1}`} aria-current={i === at || undefined}><img src={src} alt="" loading="lazy" width="120" height="90" /></button>)}
      </div>
    </section>
  )
}
