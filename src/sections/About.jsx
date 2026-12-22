import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { about } from '../data.js'
import { createJoint } from '../three/jointScene.js'
import { prefersReduced } from '../three/kit.js'

const STRIPS = 5

export default function About() {
  const root = useRef(), canvas = useRef()
  useEffect(() => {
    let joint
    try { joint = createJoint(canvas.current) } catch { /* the picture still shows */ }
    if (import.meta.env.DEV) window.__joint = joint
    if (prefersReduced()) { if (joint) joint.target = 1; return () => joint?.stage.dispose() }
    const ctx = gsap.context(() => {
      // the picture arrives as five steel profiles, sliding in from above and below
      gsap.fromTo('.strip', { yPercent: i => (i % 2 ? 1 : -1) * (70 + i * 12) }, {
        yPercent: 0, ease: 'none', stagger: 0.06,
        scrollTrigger: { trigger: '.about-pic', start: 'top 95%', end: 'top 12%', scrub: 0.6 },
      })
      gsap.fromTo('.strip i', { scaleY: 1 }, { scaleY: 0, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: '.about-pic', start: 'top 40%', end: 'top 5%', scrub: 0.6 } })
      gsap.to({}, { scrollTrigger: { trigger: root.current, start: 'top 45%', end: 'bottom 92%', scrub: true, onUpdate: s => { if (joint) joint.target = s.progress } } })
      // the heading is rolled out, wide to narrow
      gsap.fromTo('.about h2', { fontStretch: '125%' }, { fontStretch: '88%', ease: 'none', scrollTrigger: { trigger: '.about h2', start: 'top 95%', end: 'top 40%', scrub: 0.5 } })
      gsap.fromTo('.about-points li', { '--w': 0 }, { '--w': 1, ease: 'none', stagger: 0.3, scrollTrigger: { trigger: '.about-points', start: 'top 85%', end: 'bottom 70%', scrub: 0.5 } })
    }, root)
    return () => { ctx.revert(); joint?.stage.dispose() }
  }, [])
  return (
    <section className="about" id="about" ref={root}>
      <div className="about-left">
      <div className="about-pic" role="img" aria-label={about.imageAlt}>
        {Array.from({ length: STRIPS }, (_, i) => (
          <div className="strip" key={i} style={{ '--i': i, '--n': STRIPS, backgroundImage: `url(${about.image})` }}><i /></div>
        ))}
      </div>
      <div className="about-joint" aria-hidden="true"><canvas ref={canvas} /></div>
      </div>
      <div className="about-text">
        <h2>{about.title}</h2>
        {about.paragraphs.map((p, i) => <p key={i} className={i ? '' : 'lead'}>{p}</p>)}
        <ul className="about-points">{about.points.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </div>
    </section>
  )
}
