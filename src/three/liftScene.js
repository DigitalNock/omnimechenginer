import * as THREE from 'three'
import { Stage, Builder, monoPalette, damp, clamp, prefersReduced } from './kit.js'
import { MODELS } from './models.js'

/* A tall storage tower. The camera is the lift: scrolling moves it from level to level. */
const GAP = 4.3

export function createLift(canvas, keys) {
  const st = new Stage(canvas, { fov: 30, env: 0.75 })
  const { scene, camera } = st
  const mats = monoPalette()
  scene.fog = new THREE.Fog('#cf2029', 9, 17)
  const key = st.key('#ffffff', 2.6, -3.5, 5, 6, true, 3.6)
  const fill = st.key('#ffffff', 0.9, 5, 2, 3, false)

  // tower: four slotted columns and one beam pair per level
  const H = GAP * (keys.length + 1), TW = 3.4, TD = 2.6, b = new Builder()
  for (const x of [-TW / 2, TW / 2]) for (const z of [-TD / 2 - 0.4, TD / 2]) {
    b.box('frame', 0.16, H, 0.14, x, H / 2 - GAP * 0.7, z)
    for (let y = -GAP * 0.7; y < H - GAP * 0.7; y += 0.16) for (const s of [-1, 1]) b.box('beam', 0.022, 0.06, 0.004, x + s * 0.035, y, z + 0.071)
  }
  for (const x of [-TW / 2, TW / 2]) for (let y = -GAP * 0.7, i = 0; y < H - GAP; y += 0.95, i++)
    b.bar('frame', [x, y, i % 2 ? -TD / 2 - 0.4 : TD / 2], [x, y + 0.95, i % 2 ? TD / 2 : -TD / 2 - 0.4], 0.05)
  keys.forEach((_, i) => {
    const y = i * GAP
    for (const z of [TD / 2 + 0.02, -TD / 2 - 0.4]) b.box('frame', TW - 0.16, 0.17, 0.08, 0, y - 0.13, z)
    b.box('frame', TW - 0.16, 0.04, TD + 0.3, 0, y - 0.075, -0.2)
  })
  scene.add(b.build(mats))

  const size = new THREE.Vector3(), box = new THREE.Box3()
  const items = keys.map((k, i) => {
    const g = new THREE.Group(), m = MODELS[k]().build(mats)
    box.setFromObject(m); box.getSize(size); const c = box.getCenter(new THREE.Vector3())
    const s = Math.min(2.6 / size.y, 2.6 / Math.hypot(size.x, size.z))
    m.scale.setScalar(s); m.position.set(-c.x * s, 0, -c.z * s)
    const disk = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.05, 64), mats.beam); disk.position.y = -0.03; disk.receiveShadow = true
    g.add(m, disk); g.position.y = i * GAP; scene.add(g)
    return g
  })

  const api = { stage: st, target: 0, spin: 0, spinV: 0, level: 0, vis: 0 }
  let lv = 0
  const still = prefersReduced()
  st.onFrame = (dt, t) => {
    // rest at each level, move quickly between them
    const i = Math.floor(api.target), f = api.target - i, e = clamp((f - 0.28) / 0.44), goal = i + e * e * (3 - 2 * e)
    lv = damp(lv, goal, 6, dt); api.level = lv
    // after a drag the product keeps turning, then settles back to face the front
    if (!api.dragging) { api.spin += api.spinV * dt; api.spinV = damp(api.spinV, 0, 2, dt); api.spin = damp(api.spin, Math.round(api.spin / 6.2832) * 6.2832, 0.9, dt) }
    items.forEach((g, n) => {
      const d = lv - n
      g.visible = Math.abs(d) < 1.6
      g.rotation.y = -0.42 + (still ? 0 : Math.sin(t * 0.55) * 0.38) + api.spin + d * 2.4
    })
    const y = lv * GAP
    key.position.y = y + 5; key.target.position.y = y + 1; key.target.updateMatrixWorld(); fill.position.y = y + 2; fill.target.position.y = y + 1; fill.target.updateMatrixWorld()
    const wide = st.w > 860
    camera.fov = wide ? 30 : 44
    camera.position.set(0.2, y + 1.95, 8.6); camera.lookAt(0, y + 1.22, 0)
    st.shift(wide ? 0.118 : 0, wide ? 0 : 0.16)
  }
  return api
}
