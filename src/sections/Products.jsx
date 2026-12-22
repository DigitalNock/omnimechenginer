import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { products, img } from '../data.js'
import { createLift } from '../three/liftScene.js'
import { enquire, scrollTo } from '../scroll.js'

export default function Products() {
  const root = useRef(), canvas = useRef(), car = useRef(), lift = useRef()
  const [at, setAt] = useState(0), [flat, setFlat] = useState(false)
  const n = products.length

  useEffect(() => {
    let scene
    try { scene = lift.current = createLift(canvas.current, products.map(p => p.model)) } catch { setFlat(true) }
    if (import.meta.env.DEV) window.__lift = scene
    const trig = ScrollTrigger.create({
      trigger: root.current, start: 'top top', end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        const v = progress * (n - 1)
        if (scene) scene.target = v
        setAt(Math.round(v))
        if (car.current) car.current.style.setProperty('--at', v)
      },
    })
    return () => { trig.kill(); scene?.stage.dispose() }
  }, [])

  const jump = i => {
    const r = root.current, top = r.getBoundingClientRect().top + scrollY
    scrollTo(top + (r.offsetHeight - innerHeight) * i / (n - 1))
  }
  // drag to turn the product
  const drag = useRef(null)
  const down = e => { if (e.pointerType === 'mouse' && lift.current) { drag.current = e.clientX; lift.current.dragging = true; e.currentTarget.setPointerCapture(e.pointerId) } }
  const move = e => { if (drag.current !== null) { const d = e.clientX - drag.current; drag.current = e.clientX; lift.current.spin += d * 0.008; lift.current.spinV = d * 0.25 } }
  const up = () => { drag.current = null; if (lift.current) lift.current.dragging = false }

  const p = products[at]
  return (
    <section className="lift" id="products" ref={root} style={{ height: `${n * 85 + 60}svh` }}>
      <div className="lift-pin">
        {flat ? <img className="lift-flat" src={img(`${p.model}.jpg`)} alt={p.name} /> :
          <div className="lift-stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}><canvas ref={canvas} aria-hidden="true" /></div>}
        <h2 className="lift-head">Industrial racks</h2>
        <div className="lift-text" key={at} aria-live="polite">
          <h3>{p.name}</h3>
          <p>{p.text}</p>
          <div className="row">
            <Link className="btn btn-dark" to={`/${p.href}`}>View this rack</Link>
            <button className="btn btn-line" onClick={() => enquire(p.name)}>Ask for a price</button>
          </div>
        </div>
        <nav className="panel" aria-label="Choose a rack">
          <ol ref={car} style={{ '--n': n }}>
            {products.map((q, i) => (
              <li key={q.name}><button className={i === at ? 'on' : ''} aria-current={i === at || undefined} onClick={() => jump(i)}><b>{i + 1}</b><span>{q.name}</span></button></li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
