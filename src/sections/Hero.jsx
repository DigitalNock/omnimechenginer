import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { heroSteps, img } from '../data.js'
import { createHero } from '../three/heroScene.js'
import { prefersReduced } from '../three/kit.js'
import { enquire, go, scrollTo } from '../scroll.js'

export default function Hero() {
  const root = useRef(), canvas = useRef(), fill = useRef(), title = useRef()
  const [step, setStep] = useState(0), [flat, setFlat] = useState(false)
  const last = heroSteps.length - 1

  useEffect(() => {
    let scene
    try { scene = createHero(canvas.current) } catch { setFlat(true) }
    if (import.meta.env.DEV) window.__hero = scene
    if (prefersReduced()) { scene?.snap(1); setStep(last); root.current.classList.add('still'); return () => scene?.stage.dispose() }
    const move = e => { if (scene) scene.pointer = { x: e.clientX / innerWidth * 2 - 1, y: e.clientY / innerHeight * 2 - 1 } }
    addEventListener('pointermove', move, { passive: true })
    const trig = ScrollTrigger.create({
      trigger: root.current, start: 'top top', end: 'bottom bottom',
      onUpdate: ({ progress: p }) => {
        if (scene) scene.target = p
        let i = last; while (i && p < heroSteps[i].at) i--
        setStep(i)
        if (fill.current) fill.current.style.transform = `scaleY(${p})`
        // the first headline is squeezed narrower as the steel starts to roll
        if (title.current && p < 0.2) title.current.style.fontStretch = `${125 - Math.min(1, p / 0.13) * 55}%`
      },
    })
    return () => { trig.kill(); removeEventListener('pointermove', move); scene?.stage.dispose() }
  }, [])

  const jump = i => {
    const r = root.current, top = r.getBoundingClientRect().top + scrollY
    scrollTo(top + (r.offsetHeight - innerHeight) * Math.min(1, heroSteps[i].at + (i === last ? 0.095 : i ? 0.05 : 0)))
  }

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-pin">
        {flat ? <img className="hero-flat" src={img('about.jpg')} alt="" /> : <canvas ref={canvas} aria-hidden="true" />}
        <div className={`hero-shade ${step === last ? 'end' : ''}`} />
        {heroSteps.map((s, i) => {
          const T = i ? 'h2' : 'h1'
          return (
            <div key={s.name} className={`beat ${i === 0 ? 'beat-first' : ''} ${i === last ? 'beat-last' : ''} ${i === step ? 'on' : ''}`} inert={i !== step}>
              <T ref={i ? null : title}>{s.title}</T>
              {s.text && <p>{s.text}</p>}
              {(i === 0 || i === last) && (
                <div className="row">
                  <button className="btn btn-red" onClick={() => enquire()}>Get a quote</button>
                  <a className="btn btn-line" href="#products" onClick={go('#products')}>See the racks</a>
                </div>
              )}
            </div>
          )
        })}
        <nav className={`post ${step === last ? 'end' : ''}`} aria-label="Steps in making a rack">
          <span className="post-bar"><i ref={fill} /></span>
          <ol>{heroSteps.map((s, i) => <li key={s.name}><button className={i === step ? 'on' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined} onClick={() => jump(i)}>{s.name}</button></li>)}</ol>
        </nav>
      </div>
    </section>
  )
}
