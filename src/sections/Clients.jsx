import { clients } from '../data.js'

/* Simple stand-in marks until the real logos arrive */
const MARKS = [
  <path d="M4 28V4h12v12h12v12z" />, <path d="M16 3l13 26H3z" />, <path d="M16 3a13 13 0 1 0 13 13H16z" />, <path d="M3 9h26v5H3zM3 18h18v5H3z" />,
  <path d="M16 2l12 7v14l-12 7-12-7V9z" />, <path d="M4 4h10v24H4zM18 4h10v10H18z" />,
]
export const Logo = ({ c, i }) => c.logo ? <img src={c.logo} alt={c.name} /> : <><svg viewBox="0 0 32 32" aria-hidden="true">{MARKS[i % MARKS.length]}</svg><span>{c.name}</span></>

const half = Math.ceil(clients.length / 2)
const rows = [clients.slice(0, half), clients.slice(half)]

export default function Clients() {
  return (
    <section className="clients" id="clients">
      <div className="center-head">
        <span className="pill">Our clients</span>
        <h2>Trusted by <span>brands and valued customers</span></h2>
        <p>Warehouses, factories, shops and schools that use our racks and furniture</p>
      </div>
      <div className="logo-rows">
        {rows.map((row, r) => (
          <div className={`logo-row ${r ? 'back' : ''}`} key={r}>
            {/* the row is repeated so it can loop without a gap */}
            {[0, 1, 2, 3].map(k => (
              <ul key={k} aria-hidden={k > 0 || undefined}>
                {row.map((c, i) => <li key={c.name}><Logo c={c} i={r * half + i} /></li>)}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
