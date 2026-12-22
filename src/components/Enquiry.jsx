import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { company, ranges } from '../data.js'
import { bySlug } from '../catalog.js'

/** The enquiry form. On a product page that product is already chosen. */
export default function Enquiry() {
  const { pathname } = useLocation()
  const here = bySlug(pathname.slice(1).replace('.html', ''))?.name || ''
  useEffect(() => { setProduct(here) }, [here])
  const form = useRef()
  const [product, setProduct] = useState(''), [state, setState] = useState('idle')
  useEffect(() => {
    const f = e => { setProduct(e.detail); setTimeout(() => form.current?.elements.name.focus({ preventScroll: true }), 1500) }
    addEventListener('enquire', f)
    return () => removeEventListener('enquire', f)
  }, [])
  const submit = async e => {
    e.preventDefault()
    setState('sending')
    try {
      const r = await fetch('./home-enquiry.php', { method: 'POST', body: new FormData(form.current) })
      const j = await r.json()
      if (!r.ok || !j.ok) throw 0
      setState('sent'); form.current.reset(); setProduct('')
    } catch { setState('failed') }
  }
  const waText = () => {
    const f = new FormData(form.current)
    return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hello Omni Mech Engineers, I am ${f.get('name')} (${f.get('phone')}). I need: ${f.get('product') || 'a quote'}. ${f.get('message')}`)}`
  }
  return (
    <form ref={form} onSubmit={submit} className="enquiry" id="enquiry">
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Phone<input name="phone" type="tel" required pattern="[0-9+ \-]{10,15}" title="10 digit phone number" autoComplete="tel" /></label>
      <label>Product
        <select name="product" value={product} onChange={e => setProduct(e.target.value)}>
          <option value="">Not sure yet</option>
          {ranges.map(r => <optgroup key={r.title} label={r.title}>{r.items.map(([n]) => <option key={n}>{n}</option>)}</optgroup>)}
        </select>
      </label>
      <label>What do you need to store?<textarea name="message" rows="3" /></label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-red" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send enquiry'}</button>
      <p role="status" className="form-note">
        {state === 'sent' && 'Enquiry sent. We will call you on the number you gave.'}
        {state === 'failed' && <>The enquiry did not go through. <a href={waText()} target="_blank" rel="noreferrer">Send it on WhatsApp</a> or call +91 {company.phones[0]}.</>}
      </p>
    </form>
  )
}
