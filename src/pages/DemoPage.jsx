import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { demoPath, projects } from '../data/pages/projects'
import NotFoundPage from './NotFoundPage'

const KICANVAS_SCRIPT = 'https://kicanvas.org/kicanvas/kicanvas.js'

// A game, through itch.io's embeddable player.
function GameFrame({ project }) {
  const { upload, width, height } = project.embed

  // The player's backdrop matches the theme the page was opened in. It is read
  // once, after the page mounts, so the prerendered HTML carries no frame and
  // switching theme mid-game doesn't reload the frame and lose the game.
  const [backdrop, setBackdrop] = useState(null)
  useEffect(() => {
    const background = getComputedStyle(document.documentElement).getPropertyValue('--bg')
    setBackdrop(background.trim().replace('#', ''))
  }, [])

  return (
    <div className="demo-frame" style={{ '--frame-width': width, '--frame-height': height }}>
      {backdrop === null ? null : (
        <iframe
          allow="autoplay; fullscreen; gamepad"
          src={`https://itch.io/embed-upload/${upload}?color=${backdrop}`}
          title={`Play ${project.title}`}
        />
      )}
    </div>
  )
}

// A circuit board you can pan and zoom, drawn by KiCanvas straight from the
// KiCad files in the project's GitHub repo.
function BoardFrame({ project }) {
  // KiCanvas is only downloaded when a board page is opened, and only once.
  useEffect(() => {
    if (!document.querySelector(`script[src="${KICANVAS_SCRIPT}"]`)) {
      const script = Object.assign(document.createElement('script'), {
        type: 'module',
        src: KICANVAS_SCRIPT,
      })
      document.head.append(script)
    }
  }, [])

  // HEAD follows the repo's default branch.
  const files = project.repoUrl.replace('github.com', 'raw.githubusercontent.com') + '/HEAD/'

  return (
    <div className="demo-frame" style={{ '--frame-width': 3, '--frame-height': 2 }}>
      <kicanvas-embed controls="full">
        {project.pcb.map((file) => (
          <kicanvas-source key={file} src={files + encodeURI(file)} />
        ))}
      </kicanvas-embed>
    </div>
  )
}

// A project's demo shown on the site instead of on another one: games at
// /play/<slug> (projects with `embed`) and boards at /pcb/<slug> (projects with `pcb`).
export default function DemoPage({ page, slug }) {
  const project = projects.find(
    (entry) => entry.slug === slug && demoPath(entry) === `/${page}/${slug}`,
  )

  if (!project) {
    return <NotFoundPage />
  }

  return (
    <>
      <PageHeader slim title={project.title.toLowerCase()} />

      <section className="section-block">
        {project.embed ? <GameFrame project={project} /> : <BoardFrame project={project} />}
        <p className="hero-text">{project.description}</p>
        <p className="section-more demo-links">
          <a href={project.link} rel="noreferrer" target="_blank">
            {project.embed ? 'open on itch.io' : 'open in kicanvas'} ↗
          </a>
          <a href={project.repoUrl} rel="noreferrer" target="_blank">source ↗</a>
          <a href={`/projects?tab=${project.category}`}>← all {project.category}</a>
        </p>
      </section>
    </>
  )
}
