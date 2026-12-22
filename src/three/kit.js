import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/* ---------- small maths helpers ---------- */
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a, b, t) => a + (b - a) * t
/** Smooth 0..1 progress of p between a and b */
export const seg = (p, a, b) => {
  const t = clamp((p - a) / (b - a))
  return t * t * (3 - 2 * t)
}
export const damp = (cur, target, speed, dt) => lerp(cur, target, 1 - Math.exp(-speed * dt))
export const prefersReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- materials ---------- */
const paint = (color, o = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.25, ...o })

/** Blue uprights and red beams */
export const RED = '#c8101a', BLUE = '#17428f'
export const coatedPalette = (frame = BLUE, beam = RED) => ({
  frame: paint(frame),
  beam: paint(beam),
  panel: paint('#c5cbd3', { metalness: 0.45 }),
  dark: paint('#0d0f12', { roughness: 0.8 }),
  load: paint('#b98a5b', { metalness: 0, roughness: 0.85 }),
  tape: paint('#e6d3b4', { metalness: 0, roughness: 0.6 }),
  wood: paint('#8d6b48', { metalness: 0, roughness: 0.9 }),
  light: paint('#f5f5f5', { metalness: 0.05 }),
})

/** Carbon, silver and white: used against the red section */
export const monoPalette = () => ({
  ...coatedPalette(),
  frame: paint('#191d23'),
  beam: paint('#f5f5f5', { metalness: 0.1 }),
  panel: paint('#c5cbd3', { metalness: 0.4 }),
  load: paint('#dfe3e8', { metalness: 0, roughness: 0.8 }),
  tape: paint('#cf2029', { metalness: 0 }),
  wood: paint('#59616c', { metalness: 0, roughness: 0.9 }),
})

/* ---------- geometry builder: merges everything per material ---------- */
export class Builder {
  constructor() { this.parts = {} }
  add(role, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone()
    g.applyMatrix4(new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(1, 1, 1)))
    ;(this.parts[role] ||= []).push(g)
    return this
  }
  box(role, w, h, d, x, y, z, rx, ry, rz) {
    return this.add(role, new THREE.BoxGeometry(w, h, d), x, y, z, rx, ry, rz)
  }
  cyl(role, r, len, x, y, z, rx = 0, ry = 0, rz = 0, s = 16) {
    return this.add(role, new THREE.CylinderGeometry(r, r, len, s), x, y, z, rx, ry, rz)
  }
  /** Bar between two points */
  bar(role, a, b, t = 0.04) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b)
    const g = new THREE.BoxGeometry(t, A.distanceTo(B), t)
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())
    const n = g.toNonIndexed()
    n.applyMatrix4(new THREE.Matrix4().compose(A.lerp(B, 0.5), q, new THREE.Vector3(1, 1, 1)))
    ;(this.parts[role] ||= []).push(n)
    return this
  }
  build(mats, shadow = true) {
    const g = new THREE.Group()
    for (const [role, list] of Object.entries(this.parts)) {
      const m = new THREE.Mesh(mergeGeometries(list), mats[role])
      m.castShadow = m.receiveShadow = shadow
      m.name = role
      g.add(m)
    }
    return g
  }
}

/* ---------- punched steel panel (real holes) ---------- */
export function punchedPanel(w, len, { cols = [], step = 0.1, size = 0.018, plain = false, depth = 0.012 } = {}) {
  const s = new THREE.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, len], [-w / 2, len]].map(p => new THREE.Vector2(...p)))
  if (!plain) for (const cx of cols) for (let y = step * 0.7; y < len - step * 0.4; y += step) {
    // teardrop slot: wide at the top, narrow at the bottom
    s.holes.push(new THREE.Path([[-1, 0.6], [-0.5, 1.4], [0.5, 1.4], [1, 0.6], [0.45, -1.4], [-0.45, -1.4]]
      .map(([a, b]) => new THREE.Vector2(cx + a * size, y + b * size))))
  }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false })
  g.translate(0, 0, -depth / 2)
  return g
}

/* ---------- a canvas that only renders while it is on screen ---------- */
export class Stage {
  constructor(canvas, { fov = 35, shadows = true, maxDpr = 1.75, env = 0.6 } = {}) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, maxDpr))
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.shadowMap.enabled = shadows
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(fov, 1, 0.05, 80)
    const pm = new THREE.PMREMGenerator(this.renderer)
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = env
    pm.dispose()
    this.onFrame = () => {}
    this.visible = false
    this.last = performance.now()
    this.resize = this.resize.bind(this)
    this.loop = this.loop.bind(this)
    this.ro = new ResizeObserver(this.resize)
    this.ro.observe(canvas.parentElement)
    this.io = new IntersectionObserver(([e]) => {
      const was = this.visible
      this.visible = e.isIntersecting
      if (this.visible && !was) { this.last = performance.now(); this.raf = requestAnimationFrame(this.loop) }
    }, { rootMargin: '80px' })
    this.io.observe(canvas)
    this.resize()
  }
  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas.parentElement
    if (!w || !h) return
    this.w = w; this.h = h
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }
  /** Move the subject sideways / up without changing perspective (fractions of the frame) */
  shift(x, y) { this.camera.setViewOffset(this.w, this.h, -x * this.w, y * this.h, this.w, this.h) }
  loop(now) {
    if (!this.visible || this.dead) return
    const dt = Math.min((now - this.last) / 1000, 0.25)
    this.last = now
    // slow device: lower the resolution a step at a time until it runs smoothly
    this.pace = lerp(this.pace ?? 0.016, dt, 0.06)
    if (this.pace > 0.032 && (this.n = (this.n || 0) + 1) > 40 && this.renderer.getPixelRatio() > 0.7) {
      this.n = 0; this.renderer.setPixelRatio(this.renderer.getPixelRatio() * 0.8); this.resize()
    }
    this.onFrame(dt, now / 1000)
    this.renderer.render(this.scene, this.camera)
    this.raf = requestAnimationFrame(this.loop)
  }
  key(color, intensity, x, y, z, shadow = true, size = 4) {
    const l = new THREE.DirectionalLight(color, intensity)
    l.position.set(x, y, z)
    if (shadow) {
      l.castShadow = true
      l.shadow.mapSize.set(2048, 2048)
      Object.assign(l.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.5, far: 30 })
      l.shadow.bias = -0.0004; l.shadow.normalBias = 0.02
    }
    this.scene.add(l, l.target)
    return l
  }
  dispose() {
    this.dead = true
    cancelAnimationFrame(this.raf)
    this.ro.disconnect(); this.io.disconnect()
    this.scene.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => m.dispose()) })
    this.renderer.dispose()
  }
}
