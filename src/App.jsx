import { useEffect, useState } from 'react'
import SiteNav from './components/SiteNav'
import Snowfall from './components/Snowfall'
import { getRouteMeta } from './data/pages/metadata'
import { applyRouteMeta } from './lib/headMeta'
import {
  AboutPage,
  HomePage,
  NotFoundPage,
  ProjectsPage,
  FindMePage,
  BlogPage,
  BlogPostPage,
} from './pages'

// Keep the about route available even though it is hidden from the sidebar.
const pageMap = {
  home: HomePage,
  about: AboutPage,
  projects: ProjectsPage,
  'find-me': FindMePage,
  blog: BlogPage,
  'blog-post': BlogPostPage,
}

function getPageFromPath() {
  const params = new URLSearchParams(window.location.search)
  const restored = params.get('_p')
  if (restored) {
    // Arrived via the 404.html fallback on static hosting; restore the real URL.
    window.history.replaceState({}, '', restored)
  }

  // Prerendered files are served as /projects.html etc. on some hosts.
  const [first, second] = window.location.pathname
    .replace(/(\/index)?\.html$/, '')
    .split('/')
    .filter(Boolean)

  if (first === 'blog' && second) {
    return 'blog-post'
  }

  return first || 'home'
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => getPageFromPath())

  useEffect(() => {
    // Update the rendered page whenever the browser history changes.
    function handleRouteChange() {
      setCurrentPage(getPageFromPath())
    }

    window.addEventListener('popstate', handleRouteChange)

    // Default to the home route if the app loads at the site root.
    if (window.location.pathname === '/') {
      window.history.replaceState({}, '', '/home')
      setCurrentPage('home')
    } else {
      setCurrentPage(getPageFromPath())
    }

    return () => window.removeEventListener('popstate', handleRouteChange)
  }, [])

  useEffect(() => {
    applyRouteMeta(getRouteMeta(currentPage, window.location.pathname))
  }, [currentPage])

  const Page = pageMap[currentPage] ?? NotFoundPage
  const isWinter = document.documentElement.dataset.season === 'winter'

  return (
    <main className="app-shell">
      {isWinter && <Snowfall />}
      {/* Shared sidebar and brand mark stay mounted across all routes. */}
      <SiteNav currentPage={currentPage} />
      {/* The centered content area changes per page but shares the same shell. */}
      <div className="site-frame">
        <Page />
      </div>
      <footer className="site-footer">
        <p lang="la">aut viam inveniam aut faciam</p>
      </footer>
    </main>
  )
}