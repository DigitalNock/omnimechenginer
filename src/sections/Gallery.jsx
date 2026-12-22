import { useState } from 'react'
import Lightbox from '../components/Lightbox.jsx'
import { gallery } from '../data.js'

export default function Gallery() {
  const [open, setOpen] = useState(null)
  return (
    <section className="gallery" id="gallery">
      <h2>Gallery</h2>
      <div className="photos">
        {gallery.map((it, i) => (
          <button key={it.src} className={`photo ${it.size || ''}`} onClick={() => setOpen(i)} aria-label={`See ${it.name} larger`}>
            <img src={it.src} alt={it.name} loading="lazy" />
          </button>
        ))}
      </div>
      <Lightbox items={gallery} at={open} setAt={setOpen} />
    </section>
  )
}
