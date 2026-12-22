import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { createLoader } from '../three/loaderScene.js'
import { prefersReduced } from '../three/kit.js'

export default function Preloader({ onDone }) {
  const root = useRef(), canvas = useRef()
  const [n, setN] = useState(0)
  useEffect(() => {
    let scene
    try { scene = createLoader(canvas.current) } catch { /* no WebGL: the number is enough */ }
    const quick = prefersReduced(), total = quick ? 300 : 2200
    document.documentElement.classList.add('loading')
    const finish = () => { document.documentElement.classList.remove('loading'); window.dispatchEvent(new Event('page-ready')) }
    const tl = gsap.timeline({ paused: true, onComplete: onDone })
      .add(finish)
      .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: quick ? 0.01 : 0.9, ease: 'power4.inOut' })
    // counts in small capped steps, so a slow device still sees the rack being built
    let raf, last = performance.now(), spent = 0
    const step = now => {
      spent += Math.max(Math.min(now - last, 50), (now - last) * total / 5000); last = now // never longer than about 5 seconds
      const t = Math.min(1, spent / total), v = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2
      setN(Math.round(v * 100)); if (scene) scene.value = v
      if (t < 1) raf = requestAnimationFrame(step); else tl.play()
    }
    raf = requestAnimationFrame(step)
    return () => { cancelAnimationFrame(raf); tl.kill(); scene?.stage.dispose(); document.documentElement.classList.remove('loading') }
  }, [])
  return (
    <div className="preloader" ref={root} role="status" aria-label="Loading">
      <div className="preloader-stage"><canvas ref={canvas} /></div>
      <p style={{ fontStretch: `${125 - n * 0.63}%` }}>{n}<small>% built</small></p>
    </div>
  )
}
