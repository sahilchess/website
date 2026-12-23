// Client-side navigation: change the URL, tell the app, and start the new page at the top.
// `replace` swaps the current history entry instead (used for the project tabs).
export function navigate(href, { replace = false } = {}) {
  window.history[replace ? 'replaceState' : 'pushState']({}, '', href)
  window.dispatchEvent(new PopStateEvent('popstate'))
  if (!replace) window.scrollTo({ top: 0, behavior: 'instant' })
}
