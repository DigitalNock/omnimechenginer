import { Link } from 'react-router-dom'
import { company, industries, ranges } from '../data.js'
import { bySlug } from '../catalog.js'

const pic = (slug, n = 1) => `home-media/products/${slug}-${n}.jpg`

export const Ranges = () => (
  <section className="block">
    <h2>What we make</h2>
    <ul className="range-grid">
      {ranges.map(r => {
        const slug = r.items[0][1].replace('.html', '')
        return (
          <li key={r.title}>
            <Link className="range-pic" to={`/${slug}.html`} tabIndex={-1} aria-hidden="true"><img src={pic(slug)} alt="" loading="lazy" width="1200" height="900" /></Link>
            <h3>{r.title}</h3>
            <p>{r.items.map(([n, p], i) => <span key={p}>{i > 0 && ', '}<Link to={`/${p}`}>{n}</Link></span>)}</p>
          </li>
        )
      })}
    </ul>
  </section>
)

export const Industries = () => (
  <section className="block dark">
    <h2>Who we make it for</h2>
    <ul className="who-grid">
      {industries.map(d => (
        <li key={d.name}><Link to={`/${d.to}.html`}>
          <img src={pic(d.to, 4)} alt={bySlug(d.to).name} loading="lazy" width="1200" height="900" />
          <h3>{d.name}</h3><p>{d.text}</p>
        </Link></li>
      ))}
    </ul>
  </section>
)

export const CallBand = ({ title = 'Tell us the size, the load and the place.', text = 'We will suggest the right product and send you a quote.' }) => (
  <section className="band">
    <div><h2>{title}</h2><p>{text}</p></div>
    <div className="row">
      <Link className="btn btn-dark" to="/contact-us.html">Contact us</Link>
      <a className="btn btn-line" href={`tel:+91${company.phones[0]}`}>Call +91 {company.phones[0]}</a>
    </div>
  </section>
)
