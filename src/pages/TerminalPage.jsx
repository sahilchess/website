import { useEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { seasonNames } from '../components/SeasonParticles'
import { aboutPageData } from '../data/pages/about'
import { findMePageData } from '../data/pages/findMe'
import { homePageData, motto } from '../data/pages/home'
import { navItems } from '../data/pages/navigation'
import { demoPath, projectCategories, projects } from '../data/pages/projects'
import { useHackatime } from '../lib/hackatime'
import { navigate } from '../lib/navigate'

const PROMPT = 'guest@dev:~$'
const seasons = [...seasonNames, 'off']
const pages = navItems.map((item) => item.href.slice(1))
const folders = projectCategories.map((category) => category.key).filter((key) => key !== 'all')

// What a command prints: plain strings, links ({ label, text, href }), or the
// neofetch card ({ neofetch: true }).
const files = {
  'about.txt': [aboutPageData.sections[0].blocks[0].text],
  'contact.txt': findMePageData.links.map((link) => ({
    label: `${link.label.toLowerCase().padEnd(17)}`,
    text: link.href.replace(/^mailto:|\?.*$/g, ''),
    href: link.href,
  })),
  'motto.txt': [motto.latin, motto.english],
}

// Finds a project by its slug, or failing that by any part of its name ("chess").
const squash = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '')

function findProject(name) {
  const wanted = squash(name.split('/').pop())
  if (!wanted) return undefined
  return (
    projects.find((project) => squash(project.slug) === wanted) ??
    projects.find((project) => squash(project.slug + project.title).includes(wanted))
  )
}

// Each command gets its arguments and the page's controls, and returns what to print.
// Commands with an `about` are listed by `help`; the rest are there to be found.
const commands = {
  help: {
    about: 'show this list',
    run: () => [
      ...Object.entries(commands)
        .filter(([, command]) => command.about)
        .map(([name, command]) => `${(command.usage ?? name).padEnd(17)}${command.about}`),
      'tab completes a name. ↑ and ↓ walk through what you typed.',
      'anywhere on the site: / opens the command bar, g then a letter jumps to a',
      'page (g p for projects), and j and k walk down and up the project rows.',
    ],
  },
  ls: {
    usage: 'ls [folder]',
    about: 'list files, or the projects in a folder',
    run([path = '']) {
      const folder = path.split('/').filter(Boolean).pop()
      if (!folder || folder === '~') return [[...Object.keys(files), 'projects/'].join('  ')]
      if (folder === 'projects') return [folders.map((name) => `${name}/`).join('  ')]
      if (!folders.includes(folder)) return [`ls: ${path}: no such folder`]
      return [
        projects
          .filter((project) => project.category === folder)
          .map((project) => project.slug)
          .join('  '),
      ]
    },
  },
  cat: {
    usage: 'cat <name>',
    about: 'read a file or a project',
    run(args, { hackatime }) {
      const name = args.join(' ')
      if (!name) return ['cat: read what? try: cat about.txt']
      if (files[name]) return files[name]

      const project = findProject(name)
      if (!project) return [`cat: ${name}: no such file or project`]

      const hours = hackatime.hoursFor(project)
      const demo = demoPath(project) ?? project.link
      const status = project.building ? `${project.category}, in progress` : project.category
      return [
        `${project.title} [${status}]${hours ? ` ${hours} logged` : ''}`,
        project.description,
        { label: 'repo  ', text: project.repoUrl, href: project.repoUrl },
        demo && { label: 'demo  ', text: demo, href: demo },
      ].filter(Boolean)
    },
  },
  open: {
    usage: 'open <project>',
    about: "open a project's demo, or its repo if it has none",
    run(args) {
      const project = findProject(args.join(' '))
      if (!project) return [`open: ${args.join(' ') || 'nothing'}: no such project. try: ls projects`]

      if (demoPath(project)) navigate(demoPath(project))
      else window.open(project.link ?? project.repoUrl, '_blank', 'noreferrer')
      return [`opening ${project.title.toLowerCase()}...`]
    },
  },
  cd: {
    usage: 'cd <page>',
    about: `go to a page: ${pages.join(', ')}`,
    run([path = '']) {
      const place = path.split('/').filter((part) => part && part !== '~' && part !== '..').pop()
      if (folders.includes(place)) navigate(`/projects?tab=${place}`)
      else if (!place || pages.includes(place)) navigate(`/${place ?? 'home'}`)
      else return [`cd: ${path}: no such page`]
      return []
    },
  },
  whoami: {
    about: 'who is who',
    run: () => ['you: guest', `me: sahil dasari. ${homePageData.description}`],
  },
  neofetch: {
    about: 'the site at a glance',
    run: () => [{ neofetch: true }],
  },
  theme: {
    about: 'switch between light and dark',
    run(args, { theme, onToggleTheme }) {
      onToggleTheme()
      return [`theme: ${theme === 'light' ? 'dark' : 'light'}`]
    },
  },
  season: {
    usage: 'season <name>',
    about: `preview a season: ${seasons.join(', ')}`,
    run([name], { onSeason }) {
      if (!seasons.includes(name)) return [`season: pick one of ${seasons.join(', ')}`]
      onSeason(name === 'off' ? '' : name)
      return [`season: ${name}`]
    },
  },
  history: {
    about: 'everything you have typed',
    run: (args, { history }) => history.map((line, index) => `${String(index + 1).padStart(3)}  ${line}`),
  },
  // Handled by the page itself, since it empties the screen instead of printing.
  clear: { about: 'wipe the screen', run: () => [] },
  exit: {
    about: 'back to the home page',
    run() {
      navigate('/home')
      return []
    },
  },
  echo: { run: (args) => [args.join(' ')] },
  pwd: { run: () => ['/home/guest'] },
  date: { run: () => [new Date().toString().toLowerCase()] },
  sudo: { run: () => ['guest is not in the sudoers file. this incident will be reported.'] },
  rm: { run: () => ['rm: permission denied. nice try.'] },
  vim: { run: () => ['you would never get back out. try cat instead.'] },
}

// Other names for the same commands, including the verbs the command bar uses.
const aliases = { ssh: 'cd', play: 'open', view: 'open', man: 'help', fastfetch: 'neofetch', nano: 'vim' }

// Tab completion: fills in the word being typed as far as every match agrees.
function complete(input) {
  const words = input.split(' ')
  const typed = words.pop()
  const names =
    words.length === 0
      ? Object.keys(commands).filter((name) => commands[name].about)
      : [...Object.keys(files), 'projects/', ...folders, ...pages, ...seasons, ...projects.map((p) => p.slug)]
  const matches = names.filter((name) => name.startsWith(typed))
  if (!typed || matches.length === 0) return input

  let shared = matches[0]
  for (const match of matches) {
    while (!match.startsWith(shared)) shared = shared.slice(0, -1)
  }
  return [...words, shared].join(' ')
}

const LOGO = `    | | | | |
  +-----------+
--|           |--
--|   S   D   |--
--|           |--
  +-----------+
    | | | | |`

// The neofetch card: a chip with my initials next to a few facts about the site.
function Neofetch({ hackatime, season, theme }) {
  const counts = folders
    .map((folder) => `${projects.filter((project) => project.category === folder).length} ${folder}`)
    .join(', ')
  const building = projects.filter((project) => project.building)
  const facts = [
    ['os', 'react + vite'],
    ['host', 'github pages'],
    ['projects', `${projects.length} (${counts})`],
    ['building', building.map((project) => project.title.toLowerCase()).join(', ')],
    ['coded', hackatime.total && `${hackatime.total} on hackatime, ${hackatime.streak} day streak`],
    ['theme', [theme, season].filter(Boolean).join(', ')],
    ['motto', motto.latin],
  ].filter(([, value]) => value)

  return (
    <div className="neofetch">
      <pre aria-hidden="true">{LOGO}</pre>
      <div>
        <p className="neofetch-name">sahil@sahildasari.dev</p>
        <dl>
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p aria-hidden="true" className="neofetch-swatches">
          {['text', 'muted', 'subtle', 'accent', 'accent-bright'].map((color) => (
            <span key={color} style={{ background: `var(--${color})` }} />
          ))}
        </p>
      </div>
    </div>
  )
}

// A small shell for poking around the site. It starts with neofetch already run.
export default function TerminalPage({ season, theme, onSeason, onToggleTheme }) {
  const [entries, setEntries] = useState([
    { command: 'neofetch', output: [{ neofetch: true }, 'type help to see what this can do.'] },
  ])
  const [input, setInput] = useState('')
  const history = useRef([])
  // Where ↑ and ↓ currently are in the history; past the end means the line being typed.
  const position = useRef(0)
  const screenRef = useRef(null)
  const inputRef = useRef(null)
  const hackatime = useHackatime()

  // Start typing right away on a computer. On a phone this would pop the keyboard open.
  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) inputRef.current.focus({ preventScroll: true })
  }, [])

  // Keep the newest line in view.
  useEffect(() => {
    screenRef.current.scrollTop = screenRef.current.scrollHeight
  }, [entries])

  function submit(event) {
    event.preventDefault()
    const line = input.trim()
    setInput('')
    if (!line) return

    history.current.push(line)
    position.current = history.current.length

    const [name, ...args] = line.split(/\s+/)
    if (name === 'clear') return setEntries([])

    const command = commands[aliases[name] ?? name]
    const output = command
      ? command.run(args, { hackatime, history: history.current, theme, onSeason, onToggleTheme })
      : [`command not found: ${name}. type help for the list.`]
    setEntries((shown) => [...shown, { command: line, output }])
  }

  function handleKeyDown(event) {
    if (event.key === 'Tab' && input) {
      event.preventDefault()
      setInput(complete(input))
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      const step = event.key === 'ArrowUp' ? -1 : 1
      position.current = Math.max(0, Math.min(history.current.length, position.current + step))
      setInput(history.current[position.current] ?? '')
    }
  }

  return (
    <>
      <PageHeader slim title="terminal" />

      {/* Clicking anywhere on the screen puts the cursor back in the prompt,
          unless the click was to select some text. */}
      <section
        className="terminal"
        ref={screenRef}
        onClick={() => window.getSelection().isCollapsed && inputRef.current.focus()}
      >
        <div aria-live="polite" role="log">
          {entries.map((entry, index) => (
            <div className="terminal-entry" key={index}>
              <p>
                <span className="terminal-prompt">{PROMPT}</span> {entry.command}
              </p>
              {entry.output.map((item, line) =>
                item.neofetch ? (
                  <Neofetch hackatime={hackatime} key={line} season={season} theme={theme} />
                ) : item.href ? (
                  <p key={line}>
                    {item.label}
                    <a
                      href={item.href}
                      {...(item.href.startsWith('/') ? {} : { rel: 'noreferrer', target: '_blank' })}
                    >
                      {item.text}
                    </a>
                  </p>
                ) : (
                  <p key={line}>{item}</p>
                ),
              )}
            </div>
          ))}
        </div>
        <form className="terminal-line" onSubmit={submit}>
          <label className="terminal-prompt" htmlFor="terminal-input">
            {PROMPT}
          </label>
          <input
            aria-label="Type a command"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            id="terminal-input"
            ref={inputRef}
            spellCheck={false}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
          />
        </form>
      </section>
    </>
  )
}
