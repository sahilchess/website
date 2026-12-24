// Client-side navigation: change the URL, tell the app, and start the new page at the top.
// `replace` swaps the current history entry instead (used for the project tabs).
export function navigate(href, { replace = false } = {}) {
  function update() {
    window.history[replace ? 'replaceState' : 'pushState']({}, '', href)
    window.dispatchEvent(new PopStateEvent('popstate'))
    if (!replace) window.scrollTo({ top: 0, behavior: 'instant' })
  }

  // Page changes fade where the browser supports it (see ::view-transition in index.css).
  const animate =
    !replace &&
    document.startViewTransition &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (animate) document.startViewTransition(update)
  else update()
}
