let lenis = null
export const setLenis = l => { lenis = l }
export const getLenis = () => lenis

/** Smooth-scroll to a selector or a pixel position */
export function scrollTo(target, opts = {}) {
  if (lenis) return lenis.scrollTo(target, { duration: 1.4, ...opts })
  if (typeof target === 'number') return window.scrollTo(0, target)
  document.querySelector(target)?.scrollIntoView()
}

/** Opens the enquiry form with a product already chosen */
export function enquire(product) {
  window.dispatchEvent(new CustomEvent('enquire', { detail: product || '' }))
  scrollTo('#enquiry', { offset: -110 })
}
export const go = id => e => { e.preventDefault(); scrollTo(id) }
