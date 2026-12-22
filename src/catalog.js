import { ranges } from './data.js'
import { productInfo } from './products.js'

/** One flat list made from data.js (names, order) and products.js (content) */
export const catalog = ranges.flatMap(r => r.items.map(([name, page]) => {
  const slug = page.replace('.html', '')
  return { name, page, slug, range: r.title, ...productInfo[slug], images: [1, 2, 3, 4].map(n => `home-media/products/${slug}-${n}.jpg`) }
}))
export const bySlug = slug => catalog.find(p => p.slug === slug)
