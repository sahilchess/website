import { useEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
import ProjectRow from '../components/ProjectRow'
import {
  projectCategories,
  projects,
  projectsPageData,
} from '../data/pages/projects'
import { useLatestCommits, useRepoActivity } from '../lib/github'
import { useHackatime } from '../lib/hackatime'
import { navigate } from '../lib/navigate'

const categoryLabels = Object.fromEntries(
  projectCategories.map((category) => [category.key, category.label]),
)

// Rows fade in as they scroll into view. Each batch that appears together is
// staggered from zero, so rows far down the list don't wait on the ones above.
function ProjectList({ items }) {
  const [revealed, setRevealed] = useState(() => new Map())
  const listRef = useRef(null)
  const pushedAgo = useRepoActivity()
  const latestCommit = useLatestCommits()
  const { hoursFor } = useHackatime()

  useEffect(() => {
    function revealVisible() {
      const entering = [
        ...listRef.current.querySelectorAll('[data-revealed="false"]'),
      ].filter((item) => {
        const rect = item.getBoundingClientRect()
        return rect.top < window.innerHeight * 0.94 && rect.bottom > 0
      })

      if (entering.length > 0) {
        setRevealed((previous) => {
          const next = new Map(previous)
          entering.forEach((item, order) => next.set(item.dataset.slug, order))
          return next
        })
      }
    }

    revealVisible()
    window.addEventListener('scroll', revealVisible, { passive: true })
    window.addEventListener('resize', revealVisible)

    return () => {
      window.removeEventListener('scroll', revealVisible)
      window.removeEventListener('resize', revealVisible)
    }
  }, [])

  return (
    <ul className="project-list" ref={listRef}>
      {items.map((project) => (
        <ProjectRow
          commit={project.building ? (latestCommit(project) ?? '') : undefined}
          data-revealed={revealed.has(project.slug)}
          data-slug={project.slug}
          hours={hoursFor(project)}
          key={project.slug}
          project={project}
          style={{ '--row-index': revealed.get(project.slug) ?? 0 }}
          tag={project.building ? 'in progress' : categoryLabels[project.category]}
          updated={pushedAgo(project)}
        />
      ))}
    </ul>
  )
}

// The open tab lives in the URL (/projects?tab=hardware) so a section can be shared.
export default function ProjectsPage({ search = '' }) {
  const requested = new URLSearchParams(search).get('tab')
  const activeTab = categoryLabels[requested] ? requested : 'all'
  const items =
    activeTab === 'all'
      ? projects
      : projects.filter((project) => project.category === activeTab)

  return (
    <>
      <PageHeader
        description={projectsPageData.description}
        slim
        title={projectsPageData.title}
      />

      <section className="section-block">
        <div className="project-tabs" role="tablist" aria-label="Project categories">
          {projectCategories.map((tab) => (
            <button
              aria-pressed={activeTab === tab.key}
              className={activeTab === tab.key ? 'project-tab active' : 'project-tab'}
              key={tab.key}
              type="button"
              onClick={() =>
                navigate(tab.key === 'all' ? '/projects' : `/projects?tab=${tab.key}`, {
                  replace: true,
                })
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Keyed by tab so every switch starts a fresh list and animates in again. */}
        <ProjectList items={items} key={activeTab} />
      </section>
    </>
  )
}
