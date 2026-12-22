import { useState } from 'react'
import Banner from '../components/Banner.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { CallBand } from '../components/Blocks.jsx'
import { ranges } from '../data.js'
import { catalog } from '../catalog.js'

export default function GalleryPage() {
  const [range, setRange] = useState('All'), [open, setOpen] = useState(null)
  // All: the main picture of each product. One range: every picture in it.
  const items = range === 'All'
    ? catalog.map(p => ({ src: p.images[0], name: p.name }))
    : catalog.filter(p => p.range === range).flatMap(p => p.images.map(src => ({ src, name: p.name })))
  return (
    <>
      <Banner title="Gallery" text="Choose a range to see more pictures of it." image="home-media/banners/commercial-racks.jpg" />
      <section className="block">
        <div className="chips" role="group" aria-label="Filter pictures">
          {['All', ...ranges.map(r => r.title)].map(t => <button key={t} aria-pressed={t === range} onClick={() => setRange(t)}>{t}</button>)}
        </div>
        <ul className="shots" key={range}>
          {items.map((it, i) => (
            <li key={it.src}><button onClick={() => setOpen(i)} aria-label={`See ${it.name} larger`}><img src={it.src} alt={it.name} loading="lazy" width="1200" height="900" /></button><span>{it.name}</span></li>
          ))}
        </ul>
      </section>
      <CallBand />
      <Lightbox items={items} at={open} setAt={setOpen} />
    </>
  )
}
