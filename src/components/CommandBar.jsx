import { useEffect, useRef, useState } from 'react'
import { findMePageData } from '../data/pages/findMe'
import { navItems } from '../data/pages/navigation'
import { demoPath, projectCategories, projects } from '../data/pages/projects'
import { navigate } from '../lib/navigate'
import { seasonNames } from './SeasonParticles'

const MAX_RESULTS = 8
const seasons = [...seasonNames, 'off']

// The verbs listed while the prompt is empty, in this order, with what each one does.
const verbHelp = {
  ssh: 'go to a page',
  ls: 'list a project section',
  play: 'play a game',
  'view pcb': 'look at a board',
  try: 'open a live demo',
  repo: 'see the code on github',
  open: 'open a link',
  mail: '',
  theme: 'switch light and dark',
  season: 'preview a season',
}

const openTab = (href) => () => window.open(href, '_blank', 'noreferrer')
const host = (href) => new URL(href).hostname.replace(/^www\./, '')

// Everything the bar can run, built from the same data the pages use.
function buildCommands({ theme, onSeason, onToggleTheme }) {
  return [
    ...navItems.map((item) => ({
      verb: 'ssh',
      label: item.label,
      run: () => navigate(item.href),
    })),
    { verb: 'ssh', label: 'terminal', hint: 'the full shell', run: () => navigate('/terminal') },
    {
      verb: 'theme',
      label: theme === 'light' ? 'dark' : 'light',
      run: onToggleTheme,
    },
    ...projectCategories
      .filter((category) => category.key !== 'all')
      .map((category) => ({
        verb: 'ls',
        label: category.key,
        hint: 'projects',
        run: () => navigate(`/projects?tab=${category.key}`),
      })),
    ...projects
      .filter((project) => project.link)
      .map((project) => ({
        verb: project.linkLabel ?? 'try',
        label: project.title,
        hint: demoPath(project) ? 'here' : host(project.link),
        run: demoPath(project) ? () => navigate(demoPath(project)) : openTab(project.link),
      })),
    ...projects.map((project) => ({
      verb: 'repo',
      label: project.title,
      hint: 'github',
      run: openTab(project.repoUrl),
    })),
    ...findMePageData.links.map((link) => ({
      verb: link.external ? 'open' : 'mail',
      label: link.label,
      run: link.external ? openTab(link.href) : () => window.location.assign(link.href),
    })),
    ...seasons.map((season) => ({
      verb: 'season',
      label: season,
      hint: 'preview',
      run: () => onSeason(season === 'off' ? '' : season),
    })),
  ]
}

// Keeps commands containing every typed word, with the ones that start with the query first.
function search(commands, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const typed = words.join(' ')
  const text = (command) => `${command.verb} ${command.label}`.toLowerCase()
  const rank = (command) =>
    text(command).startsWith(typed) ? 0 : command.label.toLowerCase().startsWith(typed) ? 1 : 2

  return commands
    .filter((command) => words.every((word) => text(command).includes(word)))
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, MAX_RESULTS)
}

// The starting list: one row per verb. Picking a verb types it into the prompt,
// unless it only has one command, which then just runs.
function listVerbs(commands) {
  return Object.entries(verbHelp).flatMap(([verb, hint]) => {
    const matches = commands.filter((command) => command.verb === verb)
    if (matches.length === 0) return []
    return matches.length === 1 ? { ...matches[0], hint } : { verb, label: '', hint, fill: `${verb} ` }
  })
}

// Terminal-style launcher, opened with / or ctrl+k (or the "cmd: /" button in the nav).
// It is only mounted while open, so every open starts with an empty prompt.
export default function CommandBar({ theme, onClose, onSeason, onToggleTheme }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const commands = buildCommands({ theme, onSeason, onToggleTheme })
  const results = query.trim() ? search(commands, query) : listVerbs(commands)

  // Focus the prompt on open, and hand focus back to whatever had it
  // (usually the nav button) when the bar closes.
  const inputRef = useRef(null)
  const [opener] = useState(() => document.activeElement)

  useEffect(() => {
    inputRef.current.focus()
    return () => opener?.focus?.()
  }, [opener])

  function run(command) {
    if (command.fill) {
      setQuery(command.fill)
      setActive(0)
      inputRef.current.focus()
      return
    }
    onClose()
    command.run()
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      onClose()
    } else if (event.key === 'Enter' && results[active]) {
      run(results[active])
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((active + step + results.length) % Math.max(results.length, 1))
    } else if (event.key !== 'Tab') {
      return
    }
    // Tab is swallowed too: the prompt is the only thing to focus while the bar is open.
    event.preventDefault()
  }

  return (
    <div className="cmd-backdrop" onMouseDown={onClose}>
      <div
        aria-label="Command bar"
        aria-modal="true"
        className="cmd"
        role="dialog"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <label className="cmd-prompt">
          <span aria-hidden="true">sahil@dev:~$</span>
          <input
            aria-label="Type a command"
            autoCapitalize="off"
            autoComplete="off"
            placeholder="pick a command or type one"
            ref={inputRef}
            spellCheck={false}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={handleKeyDown}
          />
        </label>
        {results.length > 0 ? (
          <ul className="cmd-list" role="listbox">
            {results.map((command, index) => (
              <li
                aria-selected={index === active}
                className="cmd-item"
                key={`${command.verb} ${command.label}`}
                role="option"
                onClick={() => run(command)}
                onMouseMove={() => setActive(index)}
              >
                <span className="cmd-verb">{command.verb}</span>
                <span>{command.label.toLowerCase()}</span>
                {command.hint ? <span className="cmd-hint">{command.hint}</span> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="cmd-empty">command not found: {query.trim()}</p>
        )}
        <p className="cmd-help">↑↓ move · enter run · esc close</p>
      </div>
    </div>
  )
}
