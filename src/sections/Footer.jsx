import { Mail, MapPin, Phone } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { company, footerText, ranges } from '../data.js'
import { scrollTo } from '../scroll.js'
import Enquiry from '../components/Enquiry.jsx'

const links = [['Home', '/'], ['About', '/about-us.html'], ['Products', '/#products'], ['Gallery', '/gallery.html'], ['Clients', '/clients.html'], ['Careers', '/careers.html'], ['Contact us', '/contact-us.html']]

export const MapFrame = () => (
  <iframe title="Map to Omni Mech Engineers" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`} />
)
const Address = () => (
  <address>
    <p><MapPin size={18} aria-hidden /><span>{company.address.map(a => <span key={a}>{a}<br /></span>)}</span></p>
    {company.phones.map(p => <p key={p}><Phone size={18} aria-hidden /><a href={`tel:+91${p}`}>+91 {p}</a></p>)}
    <p><Mail size={18} aria-hidden /><a href={`mailto:${company.email}`}>{company.email}</a></p>
  </address>
)

/** short: on the Contact page, where the form and map are already in the page */
export default function Footer({ short }) {
  const { pathname, hash } = useLocation()
  const again = to => () => { if (to === pathname || to === pathname + hash) scrollTo(to.includes('#') ? to.slice(1) : 0) }
  return (
    <footer className={`footer ${short ? 'short' : ''}`} id="contact">
      {!short && <h2>Tell us what you need to store.</h2>}
      <div className="foot">
        <div className="foot-about">
          <span className="plate"><img src={company.logo} alt="Omni Mech Engineers" width="212" height="60" /></span>
          <p>{footerText}</p>
        </div>
        <nav aria-label="Footer">
          <h3>Pages</h3>
          <ul>{links.map(([t, to]) => <li key={t}><Link to={to} onClick={again(to)}>{t}</Link></li>)}</ul>
        </nav>
        {short
          ? <nav aria-label="Industrial racks"><h3>{ranges[0].title}</h3><ul>{ranges[0].items.map(([t, p]) => <li key={p}><Link to={`/${p}`}>{t}</Link></li>)}</ul></nav>
          : <div><h3>Enquiry</h3><Enquiry /></div>}
        <div className="foot-map">
          <h3>Find us</h3>
          {!short && <MapFrame />}
          <Address />
        </div>
      </div>
      <p className="legal">© {new Date().getFullYear()} {company.name}</p>
    </footer>
  )
}
