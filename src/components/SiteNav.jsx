import { navItems } from '../data/pages/navigation'

// Sidebar links plus the two small tools under them: the command bar and the theme toggle.
export default function SiteNav({ currentPage, theme, onOpenCommands, onToggleTheme }) {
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
            style={{ '--nav-index': index }}
          >
            <span className="nav-prefix">ssh</span>
            <span className="nav-label">{item.label}</span>
          </a>
        )
      })}
      <div className="nav-tools">
        <button
          type="button"
          className="nav-tool"
          onClick={onOpenCommands}
          aria-label="Open the command bar"
        >
          cmd: /
        </button>
        <button
          type="button"
          className="nav-tool"
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
        >
          theme: {theme}
        </button>
      </div>
    </nav>
  )
}
