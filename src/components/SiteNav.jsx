import { useEffect, useState } from 'react'
import { navItems } from '../data/pages/navigation'

// Browser UI colors per theme, with seasonal variants (must match index.html).
const themeColors = {
  dark: '#070402',
  light: '#faf7f2',
  'winter-dark': '#0d1f3c',
  'winter-light': '#f3f7fc',
}

// Sidebar links only show the pages meant for primary navigation.
export default function SiteNav({ currentPage }) {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'dark'
  )

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    const key = root.dataset.season ? `${root.dataset.season}-${theme}` : theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', themeColors[key] ?? themeColors[theme])
    }
  }, [theme])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    // Only persist an explicit choice so the OS preference still applies otherwise.
    try {
      localStorage.setItem('theme', next)
    } catch {}
  }

  function handleNavigate(event, href) {
    event.preventDefault()
    window.history.pushState({}, '', href)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <nav className="topnav" aria-label="Primary navigation">
      {navItems.map((item, index) => {
        const pageKey = item.href.replace(/^\//, '')
        const isActive = currentPage === pageKey || (pageKey === 'blog' && currentPage === 'blog-post')

        return (
          <a
            className={isActive ? 'active' : ''}
            href={item.href}
            key={item.label}
            style={{ '--nav-chars': item.label.length, '--nav-index': index }}
            onClick={(event) => handleNavigate(event, item.href)}
          >
            <span className="nav-prefix">ssh</span>
            <span className="nav-label">{item.label}</span>
          </a>
        )
      })}
      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle color theme"
      >
        theme:{theme === 'light' ? ' light' : ' dark'}
      </button>
    </nav>
  )
}