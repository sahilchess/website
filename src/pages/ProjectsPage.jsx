import PageHeader from '../components/PageHeader'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  projectCategories,
  projects,
  projectsPageData,
} from '../data/pages/projects'

const categoryLabels = Object.fromEntries(
  projectCategories.map((category) => [category.key, category.label]),
)

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [revealed, setRevealed] = useState(() => new Set())
  const listRef = useRef(null)

  const visibleProjects = useMemo(() => {
    if (activeTab === 'all') {
      return projects
    }

    return projects.filter((project) => project.category === activeTab)
  }, [activeTab])

  // Clear the revealed rows on a tab switch so the new list animates in.
  const selectTab = (key) => {
    if (key === activeTab) {
      return
    }
    setRevealed(new Set())
    setActiveTab(key)
  }

  // Reveal each project as it enters the viewport, once per tab visit.
  useEffect(() => {
    const list = listRef.current

    if (!list) {
      return undefined
    }

    const markAllRevealed = () => {
      setRevealed((previous) => {
        const next = new Set(previous)
        visibleProjects.forEach((project) => next.add(project.slug))
        return next
      })
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      markAllRevealed()
      return undefined
    }

    const revealSlug = (slug) => {
      setRevealed((previous) => {
        if (previous.has(slug)) {
          return previous
        }
        return new Set(previous).add(slug)
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealSlug(entry.target.dataset.slug)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -6% 0px',
      },
    )

    list.querySelectorAll('.project-item').forEach((item) => {
      if (item.dataset.revealed !== 'true') {
        observer.observe(item)
      }
    })

    // Fallback for environments where IntersectionObserver never reports
    // (hidden tabs, some embedded browsers): reveal whatever is in the
    // viewport directly, then keep checking on scroll and resize.
    const revealVisibleItems = () => {
      const viewportHeight = window.innerHeight
      list
        .querySelectorAll('.project-item[data-revealed="false"]')
        .forEach((item) => {
          const rect = item.getBoundingClientRect()
          if (rect.top < viewportHeight && rect.bottom > 0) {
            revealSlug(item.dataset.slug)
          }
        })
    }

    revealVisibleItems()
    window.addEventListener('scroll', revealVisibleItems, { passive: true })
    window.addEventListener('resize', revealVisibleItems)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', revealVisibleItems)
      window.removeEventListener('resize', revealVisibleItems)
    }
    // `revealed` is intentionally excluded: the observer only needs to run
    // when the visible set changes, and membership is checked per element.
  }, [visibleProjects])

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
              onClick={() => selectTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Keyed by tab so rows shared between tabs remount and animate again. */}
        <ul className="project-list" key={activeTab} ref={listRef}>
          {visibleProjects.map((project, index) => (
            <li
              className="project-item"
              data-revealed={revealed.has(project.slug) ? 'true' : 'false'}
              data-slug={project.slug}
              key={project.slug}
              style={{ '--row-index': index }}
            >
              <div className="project-row">
                <a
                  className="project-main"
                  href={project.repoUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="link-title">
                    {project.title}
                    <span className="link-arrow" aria-hidden="true">↗</span>
                  </span>
                  <span className="link-desc">{project.description}</span>
                </a>
                <span className="project-side">
                  <span className="project-tag">
                    {project.building
                      ? 'in progress'
                      : categoryLabels[project.category] ?? project.category}
                  </span>
                  {project.link ? (
                    <a
                      aria-label={`${project.linkLabel ?? 'try'}: ${project.title}`}
                      className="project-demo"
                      href={project.link}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {project.linkLabel ?? 'try'}
                    </a>
                  ) : null}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
