import { site } from '../data/pages/metadata'

function setMeta(selector, attr, key, content) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// Keeps <head> in sync with the current route during client-side navigation.
export function applyRouteMeta(meta) {
  document.title = meta.title
  setMeta('meta[name="description"]', 'name', 'description', meta.description)
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title)
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description)
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title)
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description)

  const url = meta.path ? `${site.url}${meta.path === '/' ? '/' : meta.path}` : null
  const canonical = document.head.querySelector('link[rel="canonical"]')
  if (url) {
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    if (canonical) canonical.setAttribute('href', url)
  }

  const robots = document.head.querySelector('meta[name="robots"]')
  if (meta.noindex) {
    setMeta('meta[name="robots"]', 'name', 'robots', 'noindex')
  } else if (robots) {
    robots.remove()
  }
}
