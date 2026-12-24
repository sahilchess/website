import { useEffect, useState } from 'react'
import CommandBar from './components/CommandBar'
import SeasonParticles from './components/SeasonParticles'
import SiteNav from './components/SiteNav'
import { getRouteMeta } from './data/pages/metadata'
import { applyRouteMeta } from './lib/headMeta'
import { navigate } from './lib/navigate'
import {
  AboutPage,
  HomePage,
  NotFoundPage,
  ProjectsPage,
  FindMePage,
  BlogPage,
  BlogPostPage,
  PlayPage,
} from './pages'

const pageMap = {
  home: HomePage,
  about: AboutPage,
  projects: ProjectsPage,
  'find-me': FindMePage,
  blog: BlogPage,
  'blog-post': BlogPostPage,
  play: PlayPage,
}

// There is no document during the build-time prerender.
const root = typeof document === 'undefined' ? null : document.documentElement

// Splits a URL such as /play/godotchess or /projects?tab=games into what the app renders from.
function parseRoute(url) {
  const { pathname, search } = new URL(url, 'https://sahildasari.dev')
  // Prerendered files are served as /projects.html etc. on some hosts.
  const [first, slug] = pathname
    .replace(/(\/index)?\.html$/, '')
    .split('/')
    .filter(Boolean)

  return {
    page: first === 'blog' && slug ? 'blog-post' : first || 'home',
    slug,
    pathname,
    search,
  }
}

function readLocation() {
  // Arrived via the 404.html fallback on static hosting; restore the real URL.
  const restored = new URLSearchParams(window.location.search).get('_p')

  if (restored?.startsWith('/') && !restored.startsWith('//')) {
    window.history.replaceState({}, '', restored)
  } else if (window.location.pathname === '/') {
    // Default to the home route if the app loads at the site root.
    window.history.replaceState({}, '', '/home')
  }

  return parseRoute(window.location.pathname + window.location.search)
}

// `url` is only passed by the prerender; in the browser the route comes from the address bar.
export default function App({ url }) {
  const [route, setRoute] = useState(() => (url ? parseRoute(url) : readLocation()))
  const [theme, setTheme] = useState(() => root?.dataset.theme || 'dark')
  const [season, setSeason] = useState(() => root?.dataset.season || '')
  const [commandsOpen, setCommandsOpen] = useState(false)

  useEffect(() => {
    // Update the rendered page whenever the browser history changes.
    const handleRouteChange = () => setRoute(readLocation())

    // Internal links change the page in place instead of reloading the site.
    function handleClick(event) {
      const link = event.target.closest?.('a[href^="/"]')
      const modified = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey

      if (link && !link.target && !modified && !event.defaultPrevented) {
        event.preventDefault()
        navigate(link.getAttribute('href'))
      }
    }

    function handleKey(event) {
      const typing = event.target.closest?.('input, textarea, [contenteditable]')
      const shortcut = event.key === 'k' && (event.metaKey || event.ctrlKey)

      if (shortcut || (event.key === '/' && !typing)) {
        event.preventDefault()
        setCommandsOpen(true)
      }
    }

    window.addEventListener('popstate', handleRouteChange)
    document.addEventListener('click', handleClick)
    document.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('popstate', handleRouteChange)
      document.removeEventListener('click', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  useEffect(() => {
    applyRouteMeta(getRouteMeta(route.page, route.pathname))
  }, [route.page, route.pathname])

  useEffect(() => {
    root.dataset.theme = theme
    if (season) root.dataset.season = season
    else delete root.dataset.season

    // The browser UI color follows whatever background the theme and season resolve to.
    const background = getComputedStyle(root).getPropertyValue('--bg').trim()
    if (background) {
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background)
    }
  }, [theme, season])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    // Only persist an explicit choice so the OS preference still applies otherwise.
    try {
      localStorage.setItem('theme', next)
    } catch {}
  }

  const Page = pageMap[route.page] ?? NotFoundPage

  return (
    <main className="app-shell">
      {/* Nothing falls across a game while it is being played. */}
      <SeasonParticles season={route.page === 'play' ? '' : season} />
      {/* Shared sidebar stays mounted across all routes. */}
      <SiteNav
        currentPage={route.page}
        theme={theme}
        onOpenCommands={() => setCommandsOpen(true)}
        onToggleTheme={toggleTheme}
      />
      {/* The centered content area changes per page but shares the same shell. */}
      <div className="site-frame">
        <Page search={route.search} slug={route.slug} />
      </div>
      {/* The motto stays pinned to the bottom of the screen; hover or tap it for the translation. */}
      <footer className="site-footer">
        <p tabIndex={0}>
          <span lang="la">aut viam inveniam aut faciam</span>
          <span className="motto-translation">i&apos;ll either find a way or make one</span>
        </p>
      </footer>
      {commandsOpen ? (
        <CommandBar
          theme={theme}
          onClose={() => setCommandsOpen(false)}
          onSeason={setSeason}
          onToggleTheme={toggleTheme}
        />
      ) : null}
    </main>
  )
}
