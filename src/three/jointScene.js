import * as THREE from 'three'
import { Stage, Builder, coatedPalette, punchedPanel, damp, seg } from './kit.js'

/* The joint that holds every pallet rack together: upright, beam, connector, bolts.
   t = 0 is fully apart, t = 1 is locked. */
export function createJoint(canvas) {
  const st = new Stage(canvas, { fov: 28, shadows: true, env: 0.7 })
  const { scene, camera } = st
  st.key('#ffffff', 2.8, -3, 4, 5, true, 2.4)
  const mats = coatedPalette()
  mats.frame.side = THREE.DoubleSide
  const root = new THREE.Group(); scene.add(root)

  const post = new THREE.Group(), H = 2.5
  const add = (g, x, z, r) => { const m = new THREE.Mesh(g, mats.frame); m.position.set(x, -H / 2, z); m.rotation.y = r; m.castShadow = m.receiveShadow = true; post.add(m) }
  add(punchedPanel(0.5, H, { cols: [-0.12, 0.12], step: 0.25, size: 0.05, depth: 0.03 }), 0, 0, 0)
  add(punchedPanel(0.4, H, { cols: [0], step: 0.5, size: 0.035, depth: 0.03 }), -0.25, -0.2, Math.PI / 2)
  add(punchedPanel(0.4, H, { cols: [0], step: 0.5, size: 0.035, depth: 0.03 }), 0.25, -0.2, Math.PI / 2)
  root.add(post)

  const beam = new Builder()
    .box('beam', 1.45, 0.42, 0.2, 1.07, 0, 0.13).box('beam', 1.45, 0.12, 0.05, 1.07, 0, 0.25)
    .box('beam', 0.05, 0.95, 0.42, 0.32, 0, 0.06).box('beam', 0.56, 0.95, 0.05, 0.06, 0, 0.055)
    .build(mats)
  for (const y of [-0.31, 0.06, 0.31]) for (const x of [-0.12, 0.12]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.1), mats.panel); h.position.set(x, y, -0.01); beam.add(h) }
  root.add(beam)

  const bolts = [[-0.12, 0.33], [0.12, -0.33]].map(([x, y], i) => {
    const g = new Builder().cyl('panel', 0.085, 0.07, 0, 0, 0.1, Math.PI / 2, 0, 0, 6).cyl('panel', 0.11, 0.018, 0, 0, 0.056, Math.PI / 2, 0, 0, 32).cyl('panel', 0.042, 0.5, 0, 0, -0.18, Math.PI / 2)
    for (let k = 0; k < 9; k++) g.add('dark', new THREE.TorusGeometry(0.042, 0.005, 4, 20), 0, 0, -0.42 + k * 0.032)
    const m = g.build(mats); m.home = [x, y, 0.04]; m.i = i; root.add(m); return m
  })
  const nuts = bolts.map(b => { const g = new THREE.Group(), n = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.034, 6, 6), mats.panel); n.castShadow = true; g.add(n); g.home = b.home; g.i = b.i; root.add(g); return g })
  const pin = new Builder().cyl('light', 0.022, 0.34, 0, 0, 0.02, Math.PI / 2).add('light', new THREE.TorusGeometry(0.06, 0.018, 8, 24), 0, -0.05, 0.19, 0, Math.PI / 2).build(mats); root.add(pin)

  const api = { stage: st, target: 0 }
  let t = 0
  st.onFrame = (dt, now) => {
    t = damp(t, api.target, 5, dt)
    const a = seg(t, 0.05, 0.6), hook = seg(t, 0.55, 0.72), screw = seg(t, 0.62, 0.97), idle = 1 - seg(t, 0.8, 1)
    beam.position.set((1 - a) * 1.2, (1 - hook) * 0.24 + Math.sin(now * 0.9) * 0.05 * (1 - a), (1 - a) * 0.75)
    beam.rotation.set((1 - a) * 0.25, (1 - a) * -0.35, (1 - a) * 0.12)
    bolts.forEach(b => { const k = seg(t, 0.62 + b.i * 0.05, 0.9 + b.i * 0.05), d = 1 - k; b.position.set(b.home[0] - d * (0.7 + b.i * 0.35), b.home[1] + d * (0.25 - b.i * 0.55) + Math.sin(now + b.i * 2) * 0.04 * d, 0.04 + d * 1.15); b.rotation.set(d * 0.5, d * 0.6, k * 14) })
    nuts.forEach(b => { const k = seg(t, 0.62 + b.i * 0.05, 0.9 + b.i * 0.05), d = 1 - k; b.position.set(b.home[0] - d * (0.95 - b.i * 1.5), b.home[1] + d * (0.65 - b.i * 1.5), -0.07 - d * 0.2 + d * 0.5); b.rotation.set(d * 1.2 + now * 0.3 * d, d * 1.1, -k * 11) })
    pin.position.set(0.16 + (1 - screw) * 0.35, 0.12 + (1 - screw) * 1.05, 0.12 + (1 - screw) * 0.5); pin.rotation.z = (1 - screw) * 1.4
    root.rotation.set(0.12, -0.5 + t * 0.35 + Math.sin(now * 0.4) * 0.05 * idle, 0)
    camera.position.set(0.55, 0.15, 7.9); camera.lookAt(0.55, 0, 0)
  }
  return api
}
