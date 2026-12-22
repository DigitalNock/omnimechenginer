import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Banner from '../components/Banner.jsx'
import Enquiry from '../components/Enquiry.jsx'
import { MapFrame } from '../sections/Footer.jsx'
import { company } from '../data.js'

export default function ContactPage() {
  return (
    <>
      <Banner title="Contact us" text="Tell us what you need to store, and we will call you back." image="home-media/banners/hd-mezzanine.jpg" />
      <section className="block contact">
        <div className="contact-form"><h2>Send an enquiry</h2><Enquiry /></div>
        <ul className="ways">
          <li><Phone aria-hidden /><div><h3>Call</h3>{company.phones.map(p => <a key={p} href={`tel:+91${p}`}>+91 {p}</a>)}</div></li>
          <li><MessageCircle aria-hidden /><div><h3>WhatsApp</h3><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">Start a chat</a></div></li>
          <li><Mail aria-hidden /><div><h3>Email</h3><a href={`mailto:${company.email}`}>{company.email}</a></div></li>
          <li><MapPin aria-hidden /><div><h3>Visit</h3><p>{company.address.map(a => <span key={a}>{a}<br /></span>)}</p></div></li>
        </ul>
      </section>
      <section className="contact-map" aria-label="Map"><MapFrame /></section>
    </>
  )
}
