import * as Dialog from '@radix-ui/react-dialog'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/** items: [{ src, name }], at: number or null */
export default function Lightbox({ items, at, setAt }) {
  const step = d => setAt((at + d + items.length) % items.length)
  const g = at !== null && items[at]
  return (
    <Dialog.Root open={at !== null} onOpenChange={o => !o && setAt(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="box-bg" />
        <Dialog.Content className="box" aria-describedby={undefined} onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
          {g && <img key={g.src} src={g.src} alt={g.name} />}
          <div className="box-bar">
            <Dialog.Title>{g ? g.name : ''}</Dialog.Title>
            <button onClick={() => step(-1)} aria-label="Previous picture"><ChevronLeft /></button>
            <button onClick={() => step(1)} aria-label="Next picture"><ChevronRight /></button>
            <Dialog.Close aria-label="Close"><X /></Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
