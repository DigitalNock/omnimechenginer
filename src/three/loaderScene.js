import * as THREE from 'three'
import { Stage, Builder, coatedPalette } from './kit.js'
import { palletRack } from './models.js'

/* Preloader: a rack drawn in outline fills with solid steel as the page loads */
export function createLoader(canvas) {
  const st = new Stage(canvas, { fov: 26, shadows: false, env: 0.7 })
  st.key('#ffffff', 2.4, -3, 5, 5, false)
  const plane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0)
  st.renderer.localClippingEnabled = true
  const mats = coatedPalette(); Object.values(mats).forEach(m => { m.clippingPlanes = [plane]; m.side = THREE.DoubleSide })
  const g = palletRack(new Builder(), { seed: 8 }).build(mats, false)
  const wire = new THREE.Group(), lm = new THREE.LineBasicMaterial({ color: '#c5cbd3', transparent: true, opacity: 0.22 })
  g.children.filter(m => m.name !== 'dark' && m.name !== 'tape').forEach(m => wire.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), lm)))
  g.add(wire); st.scene.add(g)
  const api = { stage: st, value: 0 }
  st.onFrame = (_, t) => {
    plane.constant = api.value * 4.4
    g.rotation.y = -0.6 + t * 0.55
    st.camera.position.set(0, 3.2, 12); st.camera.lookAt(0, 1.95, 0)
  }
  return api
}
