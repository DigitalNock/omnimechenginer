import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { company } from '../data.js'

/** Top of every inner page. trail: names between Home and this page */
export default function Banner({ title, text, trail = [], image }) {
  useEffect(() => {
    const old = document.title
    document.title = `${title} | ${company.name}`
    return () => { document.title = old }
  }, [title])
  return (
    <section className="banner">
      {image && <img className="banner-pic" key={image} src={image} alt="" />}
      <div className="banner-in">
        <nav aria-label="You are here"><Link to="/">Home</Link>{trail.map(t => <span key={t}>{t}</span>)}<span aria-current="page">{title}</span></nav>
        <h1 key={title}>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}
