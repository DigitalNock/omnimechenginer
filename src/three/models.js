import * as THREE from 'three'
import { Builder } from './kit.js'

/* Every product is built from code, so there are no heavy 3D files to load.
   Units are roughly metres, base sits on y = 0. */

const rnd = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

function upright(b, x, z, h, { w = 0.09, d = 0.07, face = 1, role = 'frame', slots = true } = {}) {
  b.box(role, w, h, d, x, h / 2, z)
  b.box(role, w * 1.8, 0.02, d * 2, x, 0.01, z)
  if (slots) for (let y = 0.12; y < h - 0.05; y += 0.1)
    for (const s of [-1, 1]) b.box('dark', w * 0.16, 0.045, 0.004, x + s * w * 0.23, y, z + face * (d / 2 + 0.001))
}
function sideFrame(b, x, d, h, o = {}) {
  upright(b, x, d / 2, h, { ...o, face: 1 })
  upright(b, x, -d / 2, h, { ...o, face: -1 })
  const n = Math.max(2, Math.round(h / 0.55)), st = (h - 0.3) / n
  for (let i = 0; i <= n; i++) b.bar('frame', [x, 0.15 + i * st, -d / 2], [x, 0.15 + i * st, d / 2], 0.03)
  for (let i = 0; i < n; i++) {
    const s = i % 2 ? 1 : -1
    b.bar('frame', [x, 0.15 + i * st, s * d / 2], [x, 0.15 + (i + 1) * st, -s * d / 2], 0.028)
  }
}
function beam(b, w, y, z, h = 0.12) {
  const s = Math.sign(z) || 1
  b.box('beam', w, h, 0.05, 0, y, z)
  b.box('beam', w, h * 0.3, 0.012, 0, y, z + s * 0.028)
  for (const k of [-1, 1]) {
    b.box('beam', 0.05, h * 1.7, 0.07, k * (w / 2 - 0.02), y - h * 0.15, z + s * 0.012)
    for (const j of [-1, 1]) b.cyl('panel', 0.011, 0.02, k * (w / 2 - 0.02), y - h * 0.15 + j * h * 0.5, z + s * 0.05, Math.PI / 2, 0, 0, 8)
  }
}
export function carton(b, w, h, d, x, y, z) {
  b.box('load', w, h, d, x, y + h / 2, z)
  b.box('tape', w * 0.13, h * 1.004, d * 1.006, x, y + h / 2, z)
}
export function pallet(b, x, y, z, w = 1, d = 0.95, rows = 2, seed = 7) {
  const r = rnd(seed)
  for (let i = 0; i < 6; i++) b.box('wood', w / 7.4, 0.022, d, x - w / 2 + w / 12 + (i * w) / 6, y + 0.125, z)
  for (const k of [-1, 0, 1]) b.box('wood', w, 0.09, 0.09, x, y + 0.068, z + k * (d / 2 - 0.05))
  for (const k of [-1, 0, 1]) b.box('wood', w, 0.02, 0.1, x, y + 0.012, z + k * (d / 2 - 0.05))
  const cw = (w - 0.04) / 2, cd = (d - 0.04) / 2
  for (let l = 0; l < rows; l++) for (const i of [-1, 1]) for (const j of [-1, 1]) {
    if (l === rows - 1 && r() < 0.28) continue
    carton(b, cw * (0.95 + r() * 0.04), 0.29, cd * 0.97, x + i * cw / 2, y + 0.138 + l * 0.295, z + j * cd / 2)
  }
}

/* ---- Industrial racks ---- */
export function palletRack(b = new Builder(), { loads = true, h = 4, w = 2.6, d = 1, seed = 3 } = {}) {
  for (const s of [-1, 1]) sideFrame(b, s * w / 2, d, h)
  ;[1.12, 2.24, 3.36].forEach((y, l) => {
    beam(b, w - 0.09, y, d / 2); beam(b, w - 0.09, y, -d / 2)
    for (const k of [-0.75, -0.25, 0.25, 0.75]) b.box('panel', 0.05, 0.03, d, k * w * 0.5, y + 0.06, 0)
    if (loads) for (const s of [-1, 1]) pallet(b, s * 0.6, y + 0.075, 0.02, 1.02, 0.95, 2, seed + l * 5 + s)
  })
  if (loads) for (const s of [-1, 1]) pallet(b, s * 0.6, 0, 0.02, 1.02, 0.95, 2, seed + 40 + s)
  return b
}
function panelRack(b, { h, w, d, ys, thick, lip, back, items }) {
  for (const s of [-1, 1]) sideFrame(b, s * w / 2, d, h, { w: 0.07, d: 0.06 })
  const r = rnd(items)
  for (const y of ys) {
    b.box('beam', w - 0.07, lip, 0.03, 0, y, d / 2); b.box('beam', w - 0.07, lip, 0.03, 0, y, -d / 2)
    for (let i = 0; i < 5; i++) b.box('panel', (w - 0.1) / 5 - 0.008, thick, d - 0.02, -w / 2 + 0.05 + (i + 0.5) * (w - 0.1) / 5, y + lip / 2, 0)
    let x = -w / 2 + 0.12
    while (x < w / 2 - 0.35) {
      const cw = 0.24 + r() * 0.24, ch = 0.16 + r() * 0.24
      if (r() > 0.22 && x + cw < w / 2 - 0.08) carton(b, cw, ch, d * (0.55 + r() * 0.25), x + cw / 2, y + lip / 2 + thick / 2, 0.03)
      x += cw + 0.05 + r() * 0.08
    }
  }
  if (back) b.box('panel', w - 0.05, h - 0.2, 0.01, 0, h / 2, -d / 2 - 0.035)
}
export function heavyPanel(b = new Builder()) {
  panelRack(b, { h: 2.6, w: 2.3, d: 0.8, ys: [0.25, 0.95, 1.65, 2.35], thick: 0.035, lip: 0.11, items: 11 }); return b
}
export function mediumPanel(b = new Builder()) {
  panelRack(b, { h: 2.5, w: 1.8, d: 0.55, ys: [0.15, 0.7, 1.25, 1.8, 2.35], thick: 0.02, lip: 0.055, back: true, items: 23 }); return b
}
export function slottedAngle(b = new Builder()) {
  const w = 1.6, d = 0.6, h = 2.5
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box('panel', 0.07, h, 0.008, sx * (w / 2 - 0.035), h / 2, sz * d / 2)
    b.box('panel', 0.008, h, 0.07, sx * w / 2, h / 2, sz * (d / 2 - 0.035))
    for (let y = 0.07; y < h; y += 0.075) {
      b.box('dark', 0.032, 0.014, 0.011, sx * (w / 2 - 0.035), y, sz * d / 2)
      b.box('dark', 0.011, 0.014, 0.032, sx * w / 2, y, sz * (d / 2 - 0.035))
    }
  }
  const r = rnd(5)
  ;[0.2, 0.8, 1.4, 2.0, 2.48].forEach((y, i) => {
    b.box('frame', w - 0.02, 0.05, d - 0.02, 0, y, 0)
    // corner gussets
    for (const sx of [-1, 1]) {
      const t = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(-sx * 0.16, 0), new THREE.Vector2(0, -0.16)])
      b.add('panel', new THREE.ExtrudeGeometry(t, { depth: 0.008, bevelEnabled: false }), sx * (w / 2), y - 0.02, d / 2 + 0.004)
      b.cyl('dark', 0.014, 0.02, sx * (w / 2 - 0.04), y - 0.05, d / 2 + 0.014, Math.PI / 2, 0, 0, 6)
    }
    if (i < 4) for (let k = 0; k < 4; k++) if (r() > 0.2) carton(b, 0.3, 0.18 + r() * 0.2, 0.42, -0.57 + k * 0.38, y + 0.025, 0)
  })
  return b
}
export function lockers(b = new Builder()) {
  const cw = 0.42, h = 2.1, d = 0.5, n = 5
  b.box('frame', cw * n + 0.04, h, d, 0, h / 2 + 0.14, 0)
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) if (i === 0 || i === n - 1 || s) b.box('frame', 0.05, 0.14, 0.05, -cw * n / 2 + cw * (i + 0.5) + s * 0.17, 0.07, s * 0.2)
  for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
    const x = -cw * n / 2 + cw * (i + 0.5), y = 0.14 + h * (0.25 + j * 0.5), dh = h / 2 - 0.04
    const open = (i === 3 && j === 1) || (i === 1 && j === 0)
    const role = (i + j) % 3 === 0 ? 'beam' : 'panel'
    if (open) {
      b.box('dark', cw - 0.05, dh, 0.01, x, y, d / 2 + 0.002)
      b.box('panel', cw - 0.07, 0.015, 0.03, x, y + 0.1, d / 2 + 0.006)
      b.box(role, 0.02, dh, cw - 0.03, x - cw / 2 + 0.03, y, d / 2 + cw / 2)
      continue
    }
    b.box(role, cw - 0.03, dh, 0.024, x, y, d / 2 + 0.01)
    for (let k = 0; k < 4; k++) b.box('dark', cw * 0.45, 0.012, 0.006, x, y + dh / 2 - 0.12 - k * 0.045, d / 2 + 0.022)
    b.box('dark', 0.035, 0.12, 0.03, x + cw * 0.32, y - 0.02, d / 2 + 0.03)
    b.box('light', 0.12, 0.05, 0.006, x - 0.05, y + 0.12, d / 2 + 0.024)
  }
  return b
}
export function fifo(b = new Builder()) {
  const w = 2, d = 1.7, h = 2.2
  for (const s of [-1, 0, 1]) sideFrame(b, s * w / 2, d, h, { w: 0.07 })
  const a = 0.13
  ;[0.45, 1.1, 1.75].forEach((y, l) => {
    const p = z => y - Math.tan(a) * z
    for (const z of [-d / 2, d / 2]) b.box('beam', w, 0.08, 0.05, 0, p(z) - 0.06, z + Math.sign(z) * 0.05)
    for (let lane = 0; lane < 4; lane++) {
      const x = -w / 2 + (lane + 0.5) * w / 4
      for (const s of [-1, 1]) b.box('panel', 0.02, 0.05, d, x + s * 0.21, y, 0, a)
      for (let i = 0; i < 17; i++) { const z = -d / 2 + 0.05 + i * 0.1; b.cyl('light', 0.022, 0.4, x, p(z) + 0.012, z, 0, 0, Math.PI / 2, 8) }
      const n = [4, 3, 4, 2, 3, 4][(lane + l * 2) % 6]
      for (let i = 0; i < n; i++) {
        const z = d / 2 - 0.2 - i * 0.39, role = (lane + l) % 3 === 0 ? 'beam' : 'load'
        b.box(role, 0.34, 0.22, 0.35, x, p(z) + 0.15, z, a)
        b.box('dark', 0.29, 0.02, 0.3, x, p(z) + 0.255, z, a)
      }
    }
  })
  return b
}
export function pigeon(b = new Builder()) {
  const nx = 6, ny = 6, c = 0.36, w = nx * c, h = ny * c, d = 0.42, r = rnd(17)
  b.box('panel', w, h, 0.012, 0, h / 2 + 0.12, -d / 2)
  for (let i = 0; i <= nx; i++) b.box('frame', 0.022, h + 0.02, d, -w / 2 + i * c, h / 2 + 0.12, 0)
  for (let j = 0; j <= ny; j++) {
    b.box('frame', w, 0.02, d, 0, 0.12 + j * c, 0)
    if (j < ny) b.box('beam', w, 0.035, 0.014, 0, 0.135 + j * c, d / 2 + 0.008)
  }
  for (const s of [-1, 1]) b.box('dark', 0.08, 0.12, d * 0.9, s * (w / 2 - 0.1), 0.06, 0)
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const x = -w / 2 + (i + 0.5) * c, y = 0.13 + j * c, k = r()
    if (k < 0.25) for (let m = 0; m < 3; m++) b.cyl(m === 1 ? 'panel' : 'light', 0.05, 0.36, x - 0.09 + (m % 2) * 0.1 + (m > 1 ? 0.09 : 0), y + 0.06 + (m === 1 ? 0.085 : 0), 0.02, Math.PI / 2, 0, 0, 12)
    else if (k < 0.75) carton(b, 0.2 + r() * 0.1, 0.12 + r() * 0.15, 0.32, x, y, 0)
  }
  return b
}
export function mezzanine(b = new Builder()) {
  const w = 3.1, d = 2, y = 1.45
  for (const sx of [-1, 0, 1]) for (const sz of [-1, 1]) {
    b.box('frame', 0.1, y, 0.1, sx * (w / 2 - 0.08), y / 2, sz * (d / 2 - 0.08)); b.box('dark', 0.22, 0.02, 0.22, sx * (w / 2 - 0.08), 0.01, sz * (d / 2 - 0.08))
  }
  for (const s of [-1, 1]) b.box('beam', w, 0.14, 0.06, 0, y, s * (d / 2 - 0.05))
  for (const s of [-1, 1]) b.box('beam', 0.06, 0.14, d, s * (w / 2 - 0.05), y, 0)
  for (let i = 0; i < 12; i++) b.box('panel', w / 12 - 0.01, 0.03, d, -w / 2 + (i + 0.5) * w / 12, y + 0.085, 0)
  // stairs
  const steps = 9
  for (let i = 0; i < steps; i++) b.box('panel', 0.22, 0.03, 0.55, w / 2 + 0.12 + (steps - 1 - i) * 0.17, (i + 1) * (y + 0.08) / (steps + 0.4), 0.6)
  for (const s of [-1, 1]) {
    b.bar('frame', [w / 2 + 0.05, y + 0.02, 0.6 + s * 0.29], [w / 2 + 1.6, 0.05, 0.6 + s * 0.29], 0.06)
    b.bar('beam', [w / 2 + 0.05, y + 0.75, 0.6 + s * 0.29], [w / 2 + 1.55, 0.8, 0.6 + s * 0.29], 0.035)
    b.bar('beam', [w / 2 + 1.55, 0, 0.6 + s * 0.29], [w / 2 + 1.55, 0.8, 0.6 + s * 0.29], 0.035)
  }
  // rail
  const rail = (x1, z1, x2, z2) => {
    for (const k of [0.36, 0.7]) b.bar('beam', [x1, y + 0.1 + k, z1], [x2, y + 0.1 + k, z2], 0.032)
    const n = Math.max(1, Math.round(Math.hypot(x2 - x1, z2 - z1) / 0.6))
    for (let i = 0; i <= n; i++) { const t = i / n, x = x1 + (x2 - x1) * t, z = z1 + (z2 - z1) * t; b.bar('beam', [x, y + 0.1, z], [x, y + 0.8, z], 0.032) }
  }
  const X = w / 2 - 0.04, Z = d / 2 - 0.04
  rail(-X, Z, X, Z); rail(-X, -Z, X, -Z); rail(-X, -Z, -X, Z); rail(X, -Z, X, 0.28)
  // storage above and below
  pallet(b, -0.9, 0, 0.2, 0.85, 0.85, 3, 4); pallet(b, 0.35, 0, -0.1, 0.85, 0.85, 2, 9)
  pallet(b, -0.95, y + 0.1, -0.2, 0.75, 0.75, 2, 31); pallet(b, 0.1, y + 0.1, -0.35, 0.75, 0.75, 1, 12)
  return b
}
export function spool(b = new Builder()) {
  const w = 2.2, h = 2.4
  for (const s of [-1, 1]) {
    const x = s * w / 2
    b.bar('frame', [x, 0, 0.62], [x, h, 0.12], 0.08); b.bar('frame', [x, 0, -0.62], [x, h, -0.12], 0.08)
    b.bar('frame', [x, 0.05, 0.66], [x, 0.05, -0.66], 0.07); b.bar('frame', [x, h, 0.16], [x, h, -0.16], 0.08)
    b.bar('frame', [x, 1.2, 0.36], [x, 1.2, -0.36], 0.05)
  }
  b.bar('beam', [-w / 2, 0.05, -0.6], [w / 2, 0.05, -0.6], 0.07); b.bar('beam', [-w / 2, h, 0], [w / 2, h, 0], 0.08)
  const reel = (x, y, z, R, len, col) => {
    for (const s of [-1, 1]) b.cyl('panel', R, 0.025, x + s * len / 2, y, z, 0, 0, Math.PI / 2, 32)
    b.cyl(col, R * 0.74, len - 0.03, x, y, z, 0, 0, Math.PI / 2, 32)
    for (let k = -4; k <= 4; k++) b.add('dark', new THREE.TorusGeometry(R * 0.742, 0.004, 4, 32), x + k * len / 10, y, z, 0, Math.PI / 2)
  }
  ;[[0.5, 0.5, 0.27], [1.13, 0.37, 0.25], [1.74, 0.24, 0.23]].forEach(([y, z, R], l) => {
    b.cyl('light', 0.022, w + 0.16, 0, y, z, 0, 0, Math.PI / 2)
    b.cyl('light', 0.022, w + 0.16, 0, y, -z, 0, 0, Math.PI / 2)
    const L = [0.5, 0.4, 0.62, 0.36]; let x = -w / 2 + 0.1
    L.forEach((len, i) => { reel(x + len / 2, y, z, R, len - 0.04, ['beam', 'load', 'dark', 'light'][(i + l) % 4]); if (i < 3) reel(-(x + len / 2), y, -z, R, len - 0.04, 'load'); x += len + 0.02 })
  })
  return b
}

/* ---- Other ranges (used in the gallery pictures) ---- */
export function supermarket(b = new Builder()) {
  const w = 2.4, h = 2, r = rnd(41), cols = ['beam', 'light', 'panel', 'frame', 'load']
  b.box('light', w, h, 0.05, 0, h / 2 + 0.1, -0.05)
  for (const s of [-1, 0, 1]) b.box('frame', 0.06, h + 0.1, 0.08, s * w / 2, h / 2 + 0.05, 0)
  b.box('beam', w, 0.24, 0.06, 0, h + 0.2, 0.05)
  b.box('light', w, 0.16, 0.62, 0, 0.08, 0.28)
  ;[0.17, 0.62, 1.03, 1.42, 1.78].forEach((y, i) => {
    const d = i ? 0.44 : 0.6
    if (i) b.box('light', w - 0.04, 0.025, d, 0, y, d / 2)
    b.box('beam', w - 0.04, 0.05, 0.012, 0, y, d + 0.004)
    let x = -w / 2 + 0.08
    while (x < w / 2 - 0.12) {
      const pw = 0.09 + r() * 0.08, ph = 0.14 + r() * 0.14, c = cols[Math.floor(r() * 5)], n = 1 + Math.floor(r() * 3), tin = r() < 0.4
      for (let k = 0; k < n && x < w / 2 - 0.1; k++) {
        if (tin) b.cyl(c, pw / 2.2, ph, x + pw / 2, y + 0.013 + ph / 2, d - 0.09); else b.box(c, pw * 0.92, ph, 0.12, x + pw / 2, y + 0.013 + ph / 2, d - 0.1)
        x += pw + 0.005
      }
      x += 0.02
    }
  })
  return b
}
export function trolley(b = new Builder()) {
  b.box('beam', 1.5, 0.07, 0.85, 0, 0.32, 0); b.box('panel', 1.44, 0.012, 0.79, 0, 0.36, 0)
  for (const x of [-0.58, 0.58]) for (const z of [-0.3, 0.3]) {
    b.cyl('dark', 0.11, 0.06, x, 0.11, z, Math.PI / 2, 0, 0, 24); b.cyl('panel', 0.055, 0.066, x, 0.11, z, Math.PI / 2, 0, 0, 16)
    for (const s of [-1, 1]) b.box('panel', 0.07, 0.18, 0.01, x, 0.19, z + s * 0.045)
    b.box('panel', 0.13, 0.015, 0.13, x, 0.28, z)
  }
  for (const s of [-1, 1]) b.bar('frame', [-0.72, 0.34, s * 0.36], [-0.84, 1.15, s * 0.36], 0.045)
  b.bar('frame', [-0.84, 1.15, -0.38], [-0.84, 1.15, 0.38], 0.045); b.bar('frame', [-0.78, 0.72, -0.36], [-0.78, 0.72, 0.36], 0.035)
  carton(b, 0.55, 0.38, 0.6, -0.32, 0.37, 0); carton(b, 0.6, 0.3, 0.6, 0.32, 0.37, 0.02); carton(b, 0.45, 0.28, 0.45, -0.1, 0.75, 0)
  return b
}
export function desk(b = new Builder()) {
  for (const s of [-1, 1]) {
    const x = s * 0.52
    b.bar('panel', [x, 0.03, 0.62], [x, 0.03, -0.45], 0.045)
    b.bar('panel', [x, 0.03, -0.2], [x, 0.7, -0.2], 0.045); b.bar('panel', [x, 0.68, -0.4], [x, 0.74, 0.02], 0.04)
    b.bar('panel', [x, 0.03, 0.42], [x, 0.42, 0.42], 0.045); b.bar('panel', [x, 0.42, 0.25], [x, 0.42, 0.6], 0.04); b.bar('panel', [x, 0.42, 0.58], [x, 0.86, 0.68], 0.04)
  }
  b.box('frame', 1.2, 0.035, 0.46, 0, 0.745, -0.18, -0.14); b.box('beam', 1.205, 0.02, 0.465, 0, 0.722, -0.183, -0.14)
  b.box('panel', 1.02, 0.36, 0.012, 0, 0.5, -0.36); b.box('panel', 1.02, 0.02, 0.3, 0, 0.55, -0.2)
  b.box('frame', 1.2, 0.035, 0.36, 0, 0.455, 0.42); b.box('frame', 1.2, 0.22, 0.03, 0, 0.77, 0.67, 0.22)
  return b
}
export function workstation(b = new Builder()) {
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.15
    b.box('light', 1.13, 0.04, 0.62, x, 0.75, 0); b.box('frame', 1.13, 0.42, 0.04, x, 1.0, -0.32); b.box('panel', 1.13, 0.03, 0.05, x, 1.22, -0.32)
    for (const s of [-1, 1]) b.box('panel', 0.04, 0.75, 0.55, x + s * 0.55, 0.375, 0)
    b.box('panel', 0.38, 0.62, 0.5, x + 0.32, 0.33, 0.02)
    for (let k = 0; k < 3; k++) { b.box('light', 0.35, 0.18, 0.014, x + 0.32, 0.14 + k * 0.2, 0.28); b.box('beam', 0.12, 0.018, 0.02, x + 0.32, 0.19 + k * 0.2, 0.295) }
    b.box('dark', 0.52, 0.31, 0.02, x - 0.18, 1.07, -0.14); b.box('dark', 0.04, 0.18, 0.03, x - 0.18, 0.86, -0.16); b.box('dark', 0.2, 0.012, 0.14, x - 0.18, 0.777, -0.15)
    b.box('dark', 0.4, 0.015, 0.13, x - 0.18, 0.78, 0.12)
  }
  return b
}
export function bunkBed(b = new Builder()) {
  const w = 2, d = 0.9, h = 1.75
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) b.box('frame', 0.05, h, 0.05, sx * w / 2, h / 2, sz * d / 2)
    for (const y of [0.35, 0.65, 1.25, 1.6]) b.bar('frame', [sx * w / 2, y, -d / 2], [sx * w / 2, y, d / 2], 0.035)
  }
  for (const y of [0.35, 1.25]) {
    for (const s of [-1, 1]) b.box('frame', w, 0.06, 0.035, 0, y, s * d / 2)
    b.box('light', w - 0.08, 0.13, d - 0.06, 0, y + 0.09, 0); b.box('beam', 0.36, 0.09, d - 0.25, -w / 2 + 0.28, y + 0.19, 0)
  }
  b.bar('frame', [-w / 2, 1.6, d / 2], [w * 0.2, 1.6, d / 2], 0.03); b.bar('frame', [w * 0.2, 1.6, d / 2], [w * 0.2, 1.25, d / 2], 0.03)
  for (const x of [0.55, 0.9]) b.bar('panel', [x, 0, d / 2 + 0.16], [x, 1.6, d / 2 + 0.03], 0.03)
  for (let i = 1; i < 6; i++) b.bar('panel', [0.55, i * 0.27, d / 2 + 0.16 - i * 0.022], [0.9, i * 0.27, d / 2 + 0.16 - i * 0.022], 0.028)
  return b
}

export const MODELS = { palletRack, heavyPanel, mediumPanel, slottedAngle, lockers, fifo, pigeon, mezzanine, spool, supermarket, trolley, desk, workstation, bunkBed }
