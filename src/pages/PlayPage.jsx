import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { projects } from '../data/pages/projects'
import NotFoundPage from './NotFoundPage'

// A game playable right on the site, through itch.io's embeddable player.
// Any project with an `embed` entry in src/data/pages/projects.js gets a page at /play/<slug>.
export default function PlayPage({ slug }) {
  const project = projects.find((entry) => entry.slug === slug && entry.embed)

  // The player's backdrop matches the theme the page was opened in. It is read
  // once, after the page mounts, so the prerendered HTML carries no frame and
  // switching theme mid-game doesn't reload the frame and lose the game.
  const [backdrop, setBackdrop] = useState(null)
  useEffect(() => {
    const background = getComputedStyle(document.documentElement).getPropertyValue('--bg')
    setBackdrop(background.trim().replace('#', ''))
  }, [])

  if (!project) {
    return <NotFoundPage />
  }

  const { upload, width, height } = project.embed

  return (
    <>
      <PageHeader slim title={project.title.toLowerCase()} />

      <section className="section-block">
        <div className="game-frame" style={{ '--game-width': width, '--game-height': height }}>
          {backdrop === null ? null : (
            <iframe
              allow="autoplay; fullscreen; gamepad"
              src={`https://itch.io/embed-upload/${upload}?color=${backdrop}`}
              title={`Play ${project.title}`}
            />
          )}
        </div>
        <p className="hero-text">{project.description}</p>
        <p className="section-more game-links">
          <a href={project.link} rel="noreferrer" target="_blank">open on itch.io ↗</a>
          <a href={project.repoUrl} rel="noreferrer" target="_blank">source ↗</a>
          <a href={`/projects?tab=${project.category}`}>← all {project.category}</a>
        </p>
      </section>
    </>
  )
}
