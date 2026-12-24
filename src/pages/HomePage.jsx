import PageHeader from '../components/PageHeader'
import ProjectRow from '../components/ProjectRow'
import { homePageData, homeSections } from '../data/pages/home'
import { getBuildingProjects, getFeaturedProjects } from '../data/pages/projects'
import { useLatestCommits, useRepoActivity } from '../lib/github'
import { useHackatime } from '../lib/hackatime'

export default function HomePage() {
  const pushedAgo = useRepoActivity()
  const latestCommit = useLatestCommits()
  const { total, streak, hoursFor } = useHackatime()
  const building = getBuildingProjects()
  const featured = getFeaturedProjects().filter(
    (project) => !project.building,
  )

  return (
    <div className="home-page-shell">
      {/* Decorative copper traces that draw themselves in beside the title. */}
      <svg className="hero-traces" viewBox="0 0 360 150" aria-hidden="true">
        <path d="M360 24H250L226 48H150" pathLength="1" />
        <path d="M360 54H270L246 78H90" pathLength="1" />
        <path d="M360 84H300L270 114H190" pathLength="1" />
        <path d="M360 114H330L306 138H240" pathLength="1" />
        <circle cx="144" cy="48" r="5" />
        <circle cx="84" cy="78" r="5" />
        <circle cx="184" cy="114" r="5" />
        <circle cx="234" cy="138" r="5" />
      </svg>
      <PageHeader description={homePageData.description} title={homePageData.title} />
      {/* Live from Hackatime. A blank line holds the space until it answers. */}
      <p className="home-stats">
        {total ? `${total} logged on hackatime · ${streak} day streak` : '\u00a0'}
      </p>

      <div className="home-columns">
        <section className="home-column">
          <h2 className="section-label">{homeSections.building.label}</h2>
          <p className="section-note">{homeSections.building.note}</p>
          <ul className="project-list">
            {building.map((project, index) => (
              <ProjectRow
                commit={latestCommit(project) ?? ''}
                data-revealed
                hours={hoursFor(project)}
                key={project.slug}
                project={project}
                style={{ '--row-index': index }}
                // A blank line holds the space so rows don't jump when GitHub answers.
                updated={pushedAgo(project) ?? '\u00a0'}
              />
            ))}
          </ul>
        </section>

        <section className="home-column">
          <h2 className="section-label">{homeSections.projects.label}</h2>
          <p className="section-note">{homeSections.projects.note}</p>
          <ul className="project-list">
            {featured.map((project, index) => (
              <ProjectRow
                data-revealed
                hours={hoursFor(project)}
                key={project.slug}
                project={project}
                style={{ '--row-index': index }}
              />
            ))}
          </ul>
          <p className="section-more">
            <a href="/projects">all projects →</a>
          </p>
        </section>

        <section className="home-column">
          <h2 className="section-label">{homeSections.writing.label}</h2>
          <p className="section-note">{homeSections.writing.note}</p>
        </section>
      </div>
    </div>
  )
}
