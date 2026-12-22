import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { reviews, google } from '../data.js'

const Stars = ({ score, size = 20 }) => (
  <span className="stars" role="img" aria-label={`${score} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map(n => {
      const fill = Math.max(0, Math.min(1, score - n + 1)) * 100
      return <svg key={n} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <defs><linearGradient id={`s${score}-${n}`}><stop offset={`${fill}%`} stopColor="#fbbc04" /><stop offset={`${fill}%`} stopColor="#d5d9de" /></linearGradient></defs>
        <path fill={`url(#s${score}-${n})`} d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z" />
      </svg>
    })}
  </span>
)
const COLOURS = ['#17428f', '#cf2029', '#292e35', '#59616c']

export default function Reviews() {
  const track = useRef()
  const slide = d => {
    const t = track.current, w = t.firstElementChild.offsetWidth + 22, end = t.scrollWidth - t.clientWidth
    const next = d > 0 && t.scrollLeft >= end - 5 ? 0 : d < 0 && t.scrollLeft <= 5 ? end : t.scrollLeft + d * w
    t.scrollTo({ left: next, behavior: 'smooth' })
  }
  return (
    <section className="reviews" id="reviews">
      <div className="rev-head">
        <div>
          <h2>What our customers say</h2>
          {google.rating && <p className="rev-score"><b>{google.rating.toFixed(1)}</b><Stars score={google.rating} size={26} /><span>{google.count} Google reviews</span></p>}
        </div>
        <div className="rev-actions">
          <a className="btn btn-dark" href={google.link} target="_blank" rel="noreferrer">See reviews on Google</a>
          <button className="round" onClick={() => slide(-1)} aria-label="Previous reviews"><ChevronLeft /></button>
          <button className="round" onClick={() => slide(1)} aria-label="Next reviews"><ChevronRight /></button>
        </div>
      </div>
      <ul className="rev-track" ref={track} tabIndex={0} aria-label="Customer reviews">
        {reviews.map((r, i) => (
          <li className="rev-card" key={i}>
            <div className="rev-who">
              <span className="avatar" style={{ background: COLOURS[i % COLOURS.length] }} aria-hidden="true">{r.person[0]}</span>
              <div><h3>{r.person}</h3><small>{r.role}</small></div>
            </div>
            <div className="rev-stars"><Stars score={r.score} />{r.when && <small>{r.when}</small>}</div>
            <blockquote>{r.text}</blockquote>
            <p className="rev-foot"><span>{r.product}</span>{r.sample ? <em>Sample review</em> : <span>Posted on Google</span>}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
