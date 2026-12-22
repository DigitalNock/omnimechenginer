import * as THREE from 'three'
import { Stage, Builder, punchedPanel, coatedPalette, BLUE, RED, clamp, lerp, seg, damp } from './kit.js'
import { palletRack, pallet } from './models.js'

/* One rack, made from a steel coil. Everything is a pure function of p (0..1),
   so scrolling back un-builds it. The ranges below match HERO_STEPS in data.js. */

const L = 4, W = 2.6, D = 1, WEB = 0.18, FL = 0.12, LIP = 0.035, FLAT_Y = 1.15
const X = W / 2, Z = D / 2

// [p, camera x,y,z, target x,y,z]
const CAMERA = [
  [0.0, 1.0, 2.4, 6.0, -1.35, 1.35, 0],
  [0.13, 0.9, 2.3, 3.6, -0.7, 1.1, 0],
  [0.2, 0.9, 2.25, 2.5, -0.1, 1.15, 0],
  [0.29, 2.7, 2.1, 2.4, 1.5, 1.1, 0],
  [0.4, 3.9, 1.85, 1.35, 1.75, 1.08, 0],
  [0.5, 4.4, 2.0, 6.6, 0, 1.75, 0],
  [0.62, 1.0, 1.6, 7.6, 0, 1.95, 0],
  [0.74, -4.4, 2.6, 6.0, 0, 1.95, 0],
  [0.84, -3.0, 2.2, 7.4, 0, 1.95, 0],
  [0.91, -5.6, 1.9, 4.4, 0.5, 1.8, 0.6],
  [1.0, -5.4, 1.75, 2.35, 4, 1.8, 2.05],
]
function cameraAt(p, pos, tgt) {
  let i = 0
  while (i < CAMERA.length - 2 && p > CAMERA[i + 1][0]) i++
  const a = CAMERA[i], b = CAMERA[i + 1], a0 = CAMERA[Math.max(0, i - 1)], b1 = CAMERA[Math.min(CAMERA.length - 1, i + 2)]
  const h = b[0] - a[0], t = clamp((p - a[0]) / h), t2 = t * t, t3 = t2 * t
  const v = k => {
    // monotone-ish hermite between keys, so the camera never jerks
    const ma = (b[k] - a0[k]) / Math.max(1e-6, b[0] - a0[0]) * h, mb = (b1[k] - a[k]) / Math.max(1e-6, b1[0] - a[0]) * h
    return (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * ma + (-2 * t3 + 3 * t2) * b[k] + (t3 - t2) * mb
  }
  pos.set(v(1), v(2), v(3)); tgt.set(v(4), v(5), v(6))
}

/** Raw steel that turns into painted steel below a rising world height */
function coatable(color, uniforms) {
  const m = new THREE.MeshStandardMaterial({ color: '#aeb6c0', metalness: 0.85, roughness: 0.36 })
  m.onBeforeCompile = s => {
    s.uniforms.uCoat = uniforms.uCoat
    s.uniforms.uPaint = { value: new THREE.Color(color) }
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vWY;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWY = (modelMatrix * vec4(transformed, 1.0)).y;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vWY; uniform float uCoat; uniform vec3 uPaint; float cAmt;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ncAmt = smoothstep(0.0, 0.22, uCoat - vWY); diffuseColor.rgb = mix(diffuseColor.rgb, uPaint, cAmt);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, 0.2, cAmt); roughnessFactor = mix(roughnessFactor, 0.42, cAmt);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.45, 0.12) * smoothstep(0.16, 0.0, abs(uCoat - vWY - 0.1)) * 0.55;')
  }
  m.customProgramCacheKey = () => 'coat'
  return m
}

/** Flat strip made of five hinged panels, which can fold into an upright */
function makeProfile(mat, plain) {
  const g = new THREE.Group()
  const mesh = geo => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; return m }
  g.add(mesh(punchedPanel(WEB, L, { plain, cols: [-0.045, 0.045], step: 0.1, size: 0.02 })))
  const hinges = []
  for (const s of [-1, 1]) {
    const flange = new THREE.Group(); flange.position.x = s * WEB / 2
    const f = mesh(punchedPanel(FL, L, { plain, cols: [0], step: 0.2, size: 0.016 })); f.position.x = s * FL / 2; flange.add(f)
    const lip = new THREE.Group(); lip.position.x = s * FL
    const l = mesh(punchedPanel(LIP, L, { plain: true })); l.position.x = s * LIP / 2; lip.add(l)
    flange.add(lip); g.add(flange); hinges.push([flange, lip, s])
  }
  g.fold = t => hinges.forEach(([f, l, s]) => { f.rotation.y = s * t * Math.PI / 2; l.rotation.y = s * clamp(t * 1.4) * Math.PI / 2 })
  return g
}

export function createHero(canvas) {
  const st = new Stage(canvas, { fov: 34, env: 0.5 })
  const { scene, camera, renderer } = st
  renderer.localClippingEnabled = true
  scene.fog = new THREE.Fog('#101216', 11, 30)
  const key = st.key('#fff1e0', 3.1, 4, 8, 6, true, 6.5)
  st.key('#dfe6f2', 0.55, -6, 4, -5, false)

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ color: '#23272d', roughness: 0.7, metalness: 0.1, transparent: true }))
  // the floor melts into the page background, so there is no horizon line
  floor.material.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vFl;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFl = position.xy;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vFl;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a = smoothstep(15.0, 4.0, length(vFl));')
  }
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor)

  const uniforms = { uCoat: { value: -1 } }
  const steel = coatable(BLUE, uniforms), beamMat = coatable(RED, uniforms)
  const mats = coatedPalette()

  /* --- coil, conveyor, strip --- */
  const stripMat = new THREE.MeshStandardMaterial({ color: '#aeb6c0', metalness: 0.85, roughness: 0.36, side: THREE.DoubleSide })
  const cutPlain = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), cutLeft = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0), cutPunch = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0)
  const plainMat = stripMat.clone(); plainMat.clippingPlanes = [cutPlain, cutLeft]; plainMat.clipShadows = true
  const punchMat = stripMat.clone(); punchMat.clippingPlanes = [cutPunch]; punchMat.clipShadows = true
  steel.side = THREE.DoubleSide

  const hero = new THREE.Group(); scene.add(hero)
  const plainStrip = makeProfile(plainMat, true), punchStrip = makeProfile(punchMat, false), upright0 = makeProfile(steel, false)
  hero.add(plainStrip, punchStrip, upright0)

  const coil = new THREE.Group(); scene.add(coil)
  const coilW = WEB + 2 * FL + 2 * LIP
  const wound = new THREE.Group(); coil.add(wound)
  {
    // side profile with fine steps so the wound layers catch the light
    const pts = [], n = 26
    for (let i = 0; i <= n; i++) { const r = lerp(0.3, 0.78, i / n), z = coilW / 2 - (i % 2) * 0.012; pts.push(new THREE.Vector2(r, z)) }
    for (let i = n; i >= 0; i--) { const r = lerp(0.3, 0.78, i / n), z = -coilW / 2 + (i % 2) * 0.012; pts.push(new THREE.Vector2(r, z)) }
    pts.push(pts[0].clone())
    const c = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), new THREE.MeshStandardMaterial({ color: '#b4bcc6', metalness: 0.9, roughness: 0.34, side: THREE.DoubleSide, flatShading: false }))
    c.rotation.x = Math.PI / 2; c.castShadow = c.receiveShadow = true; wound.add(c)
    for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.5, coilW + 0.012), mats.beam); const a = i * Math.PI * 2 / 3; s.position.set(Math.cos(a) * 0.54, Math.sin(a) * 0.54, 0); s.rotation.z = a + Math.PI / 2; s.castShadow = true; wound.add(s) }
  }
  const cradle = new Builder()
  cradle.cyl('dark', 0.26, coilW + 0.3, 0, 0, 0, Math.PI / 2, 0, 0, 32).cyl('panel', 0.1, coilW + 0.44, 0, 0, 0, Math.PI / 2, 0, 0, 24)
  for (const s of [-1, 1]) { cradle.bar('dark', [0, 0, s * 0.37], [-0.6, -1.9, s * 0.37], 0.09); cradle.bar('dark', [0, 0, s * 0.37], [-0.95, -1.9, s * 0.37], 0.09); cradle.box('dark', 0.9, 0.08, 0.14, -0.75, -1.89, s * 0.37) }
  coil.add(cradle.build(mats))

  const conveyor = new THREE.Group(); scene.add(conveyor)
  const rollers = []
  {
    const b = new Builder()
    for (const s of [-1, 1]) b.box('dark', 4.3, 0.1, 0.05, 0.1, FLAT_Y - 0.1, s * 0.34)
    for (const x of [-1.8, 0.1, 2.05]) for (const s of [-1, 1]) b.box('dark', 0.07, FLAT_Y - 0.1, 0.05, x, (FLAT_Y - 0.1) / 2, s * 0.34)
    conveyor.add(b.build(mats))
    const rg = new Builder().cyl('panel', 0.045, 0.64, 0, 0, 0, Math.PI / 2).box('beam', 0.02, 0.012, 0.64, 0, 0.045, 0)
    for (let i = 0; i < 15; i++) { const r = rg.build(mats); r.position.set(-1.95 + i * 0.29, FLAT_Y - 0.055, 0); conveyor.add(r); rollers.push(r) }
  }

  /* --- laser head and sparks --- */
  const laser = new THREE.Group(); scene.add(laser)
  laser.add(new Builder()
    .box('light', 0.3, 0.34, 0.34, 0, 0.62, 0).box('beam', 0.305, 0.05, 0.345, 0, 0.5, 0)
    .cyl('panel', 0.07, 0.2, 0, 0.36, 0).cyl('dark', 0.035, 0.14, 0, 0.2, 0)
    .box('dark', 0.16, 0.18, 0.9, 0, 0.62, -0.45).box('dark', 0.12, 1.75, 0.12, 0, -0.18, -0.86).build(mats))
  const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.012, 0.14, 8), new THREE.MeshBasicMaterial({ color: '#ffd9a8' })); glow.position.y = 0.07; laser.add(glow)
  const hot = new THREE.PointLight('#ff8a2b', 0, 3.2, 1.6); hot.position.y = 0.06; laser.add(hot)
  const NS = 170, seeds = Array.from({ length: NS }, () => ({ a: Math.random() * 6.28, v: 0.7 + Math.random() * 2.3, u: 0.2 + Math.random() * 1.9, o: Math.random(), l: 0.35 + Math.random() * 0.5 }))
  const sparkGeo = new THREE.BufferGeometry(); sparkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NS * 6), 3)); sparkGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(NS * 6), 3))
  const sparks = new THREE.LineSegments(sparkGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); sparks.frustumCulled = false; laser.add(sparks)
  const drawSparks = (time, amt) => {
    sparks.visible = amt > 0.01; if (!sparks.visible) return
    const P = sparkGeo.attributes.position.array, C = sparkGeo.attributes.color.array
    seeds.forEach((s, i) => {
      const t = ((time * 1.3 + s.o) % s.l), at = q => [Math.cos(s.a) * s.v * q, s.u * q - 4.9 * q * q, Math.sin(s.a) * s.v * q]
      P.set(at(t), i * 6); P.set(at(Math.max(0, t - 0.035)), i * 6 + 3)
      const f = amt * (1 - t / s.l); C.set([f * 1.6, f * 0.95, f * 0.45, f, f * 0.3, 0], i * 6)
    })
    sparkGeo.attributes.position.needsUpdate = sparkGeo.attributes.color.needsUpdate = true
  }

  /* --- the other three uprights --- */
  const others = [[X, Z, 0], [-X, -Z, 1], [X, -Z, 1]].map(([x, z, back], i) => {
    const u = makeProfile(steel, false); u.fold(1); scene.add(u)
    return { u, x, z, back, i }
  })
  const flatQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0)))
  const upF = new THREE.Quaternion(), upB = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI)

  /* --- base plates, bracing --- */
  const plates = [[-X, Z], [X, Z], [-X, -Z], [X, -Z]].map(([x, z]) => {
    const g = new Builder().box('frame', 0.3, 0.02, 0.26, 0, 0.01, 0).build({ frame: steel }), bolts = new Builder()
    for (const k of [-1, 1]) bolts.cyl('panel', 0.026, 0.05, k * 0.115, 0.04, 0.07, 0, 0, 0, 6).cyl('panel', 0.012, 0.11, k * 0.115, 0.05, 0.07)
    const b = bolts.build(mats); g.add(b); g.position.set(x, 0, z); g.bolts = b; scene.add(g); return g
  })
  const braces = []
  for (const x of [-X, X]) for (let i = 0; i < 6; i++) {
    const y0 = 0.25 + i * 0.6, s = i % 2 ? 1 : -1
    for (const [a, b] of [[[x, y0, -Z + 0.06], [x, y0, Z - 0.06]], [[x, y0, s * (Z - 0.06)], [x, y0 + 0.6, -s * (Z - 0.06)]]]) {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), g = new THREE.BoxGeometry(0.04, 1, 0.03); g.translate(0, 0.5, 0)
      const m = new THREE.Mesh(g, steel); m.position.copy(A); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())
      m.len = A.distanceTo(B); m.castShadow = true; m.i = i; scene.add(m); braces.push(m)
    }
  }

  /* --- beams, decks, pallets --- */
  const beams = []
  ;[1.12, 2.24, 3.36].forEach((y, l) => [1, -1].forEach(s => {
    const b = new Builder(), w = W - 0.12
    b.box('beam', w, 0.13, 0.05, 0, 0, 0).box('beam', w, 0.04, 0.014, 0, 0, s * 0.03)
    for (const k of [-1, 1]) b.box('beam', 0.07, 0.24, 0.02, k * (w / 2 + 0.01), -0.02, s * 0.05)
    const g = b.build({ beam: beamMat }); g.position.set(0, y, s * (Z + 0.045)); g.home = g.position.clone(); g.s = s; g.l = l; scene.add(g); beams.push(g)
  }))
  const decks = [1.12, 2.24, 3.36].map((y, l) => {
    const b = new Builder(); for (let i = 0; i < 7; i++) b.box('panel', 0.05, 0.03, D, -1.05 + i * 0.35, 0.075, 0)
    const g = b.build(mats); g.position.y = y; g.l = l; scene.add(g); return g
  })
  const loads = []
  ;[0, 1.12, 2.24, 3.36].forEach((y, l) => [-1, 1].forEach(s => {
    const b = new Builder(); pallet(b, 0, 0, 0, 1.05, 0.95, 2, 5 + l * 3 + s)
    const g = b.build(mats); g.home = new THREE.Vector3(s * 0.6, y + (l ? 0.09 : 0), 0); g.i = l * 2 + (s > 0 ? 1 : 0); scene.add(g); loads.push(g)
  }))

  /* --- the finished aisle --- */
  const bay = palletRack(new Builder(), { seed: 8, w: W }).build(mats)
  const slots = []
  for (let i = -2; i <= 7; i++) { if (i !== 0) slots.push([i * W, 0, 0]); slots.push([i * W, 4.1, Math.PI]) }
  const aisle = bay.children.map(m => { const im = new THREE.InstancedMesh(m.geometry, m.material, slots.length); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im); return im })
  const lines = [0.95, 3.15].map(z => { const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 0.08), new THREE.MeshBasicMaterial({ color: '#cf2029', fog: true })); m.rotation.x = -Math.PI / 2; m.position.set(-7, 0.004, z); m.geometry.translate(13, 0, 0); scene.add(m); return m })
  const lamps = [0, 1, 2, 3].map(i => { const l = new THREE.PointLight('#ffe9d2', 0, 10, 1.5); l.position.set(-2 + i * 4.2, 4.7, 2.05); scene.add(l); return l })
  const tmp = new THREE.Object3D()

  const pos = new THREE.Vector3(), tgt = new THREE.Vector3(), q = new THREE.Quaternion()
  const place = (g, back, tFlat, tStand, x, z, fromX, fromZ) => {
    g.quaternion.slerpQuaternions(flatQ, back ? upB : upF, tStand)
    const fx = lerp(-9, fromX, tFlat)
    g.position.set(lerp(fx, x, tStand), lerp(FLAT_Y, 0.02, tStand), lerp(fromZ, z, tStand))
  }

  function update(p, time) {
    // 1. uncoil
    const roll = seg(p, 0.02, 0.13), tip = lerp(-1.35, 2.02, roll)
    // 2. cut slots
    const cut = clamp((p - 0.145) / 0.13), head = lerp(-2.05, 2.05, cut), cutting = p > 0.14 && p < 0.282
    // 3. fold
    const fold = seg(p, 0.3, 0.41)
    // 4. stand
    const stand = seg(p, 0.43, 0.52)

    const rawPhase = p < 0.29
    plainStrip.visible = p < 0.285; punchStrip.visible = p > 0.14 && rawPhase; upright0.visible = !rawPhase
    cutPlain.constant = tip; cutLeft.constant = -(p > 0.14 ? head : -9); cutPunch.constant = head
    place(hero, 0, 1, stand, -X, Z, -2, 0)
    upright0.fold(fold)
    hero.position.y += fold * 0.13 * (1 - stand)

    const leave = seg(p, 0.13, 0.17)
    // the strip leaves from the underside of the coil
    coil.position.set(-1.95 - leave * 7, FLAT_Y + 0.785, 0)
    wound.rotation.z = roll * 5.2 + (p < 0.02 ? Math.sin(time * 0.6) * 0.03 : 0)
    coil.visible = leave < 1
    const sink = seg(p, 0.43, 0.49)
    conveyor.position.y = -sink * 1.5; conveyor.visible = sink < 1
    rollers.forEach(r => { r.rotation.z = -roll * 30 - fold * 9 })

    laser.visible = p > 0.125 && p < 0.31
    laser.position.set(head, FLAT_Y + 0.012 + (1 - seg(p, 0.125, 0.145)) * 2.5 + seg(p, 0.282, 0.31) * 2.5, Math.sin(p * 900) * 0.045)
    const amt = cutting ? 1 : 0
    drawSparks(time, amt); glow.visible = !!amt; hot.intensity = amt * (7 + Math.sin(time * 60) * 2)

    others.forEach(({ u, x, z, back, i }) => {
      u.visible = p > 0.36
      place(u, back, seg(p, 0.37 + i * 0.012, 0.44 + i * 0.012), seg(p, 0.44 + i * 0.012, 0.53 + i * 0.01), x, z, -2, -0.62 - i * 0.55)
    })
    plates.forEach((g, i) => { const t = seg(p, 0.5 + i * 0.006, 0.535 + i * 0.006); g.visible = t > 0; g.scale.setScalar(Math.max(0.001, t)); g.bolts.position.y = (1 - seg(p, 0.515 + i * 0.006, 0.56 + i * 0.006)) * 0.7 })
    braces.forEach(m => { const t = seg(p, 0.52 + m.i * 0.009, 0.555 + m.i * 0.009); m.visible = t > 0; m.scale.y = Math.max(0.001, t * m.len) })

    beams.forEach((g, i) => {
      const o = g.l * 0.02 + (g.s < 0 ? 0.008 : 0), t = seg(p, 0.6 + o, 0.655 + o), lock = seg(p, 0.655 + o, 0.672 + o)
      g.visible = t > 0
      g.position.set(g.home.x + (1 - t) * (g.l % 2 ? -5 : 5), g.home.y + 0.16 * (1 - lock) + (1 - t) * 0.6, g.home.z + g.s * (1 - t) * 2.6)
      g.rotation.y = (1 - t) * (g.l % 2 ? 1 : -1) * 0.9
    })
    uniforms.uCoat.value = lerp(-0.4, 4.6, clamp((p - 0.725) / 0.075))
    decks.forEach(g => { const t = seg(p, 0.79 + g.l * 0.008, 0.82 + g.l * 0.008); g.visible = t > 0; g.position.z = (1 - t) * 3 })
    loads.forEach(g => {
      const a = 0.805 + g.i * 0.0095, t = seg(p, a, a + 0.04)
      g.visible = t > 0
      g.position.set(g.home.x, g.home.y + 0.22 * (1 - seg(p, a + 0.028, a + 0.042)), (1 - t) * 3.2)
    })

    const grow = p > 0.895
    aisle.forEach(im => { im.visible = grow })
    if (grow) {
      slots.forEach(([x, z, r], i) => {
        const a = 0.9 + (Math.abs(x) / W) * 0.006 + (z ? 0.012 : 0), t = seg(p, a, a + 0.05)
        tmp.position.set(x, -4.4 * (1 - t), z); tmp.rotation.y = r; tmp.updateMatrix()
        aisle.forEach(im => im.setMatrixAt(i, tmp.matrix))
      })
      aisle.forEach(im => { im.instanceMatrix.needsUpdate = true })
    }
    const ln = seg(p, 0.9, 0.97); lines.forEach(m => { m.visible = ln > 0; m.scale.x = Math.max(0.001, ln) })
    lamps.forEach((l, i) => { l.intensity = seg(p, 0.92 + i * 0.012, 0.95 + i * 0.012) * 26 })
    key.intensity = lerp(3.1, 1.7, seg(p, 0.92, 1))

    cameraAt(p, pos, tgt)
    camera.position.copy(pos); camera.lookAt(tgt)
  }

  let p = 0
  const api = {
    stage: st, target: 0, pointer: { x: 0, y: 0 }, mx: 0, my: 0,
    snap(v) { p = api.target = v },
    get p() { return p },
  }
  st.onFrame = (dt, t) => {
    p = damp(p, api.target, 7, dt)
    if (Math.abs(p - api.target) < 0.00005) p = api.target
    update(p, t)
    api.mx = damp(api.mx, api.pointer.x, 3, dt); api.my = damp(api.my, api.pointer.y, 3, dt)
    camera.translateX(api.mx * 0.14); camera.translateY(-api.my * 0.08)
    // leave room for the words: subject to the right on desktop, higher up on phones
    const end = seg(p, 0.9, 0.98), wide = st.w > 860
    camera.fov = wide ? 34 : lerp(54, 60, end); if (wide) camera.fov = lerp(34, 46, end)
    st.shift(wide ? lerp(0.17, 0, end) : 0, wide ? 0 : lerp(0.13, 0.05, end))
  }
  return api
}
