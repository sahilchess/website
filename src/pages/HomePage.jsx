import PageHeader from '../components/PageHeader'
import ProjectRow from '../components/ProjectRow'
import { homePageData, homeSections } from '../data/pages/home'
import { getBuildingProjects, getFeaturedProjects } from '../data/pages/projects'
import { useRepoActivity } from '../lib/github'
import { useHackatime } from '../lib/hackatime'

export default function HomePage() {
  const pushedAgo = useRepoActivity()
  const { total, streak, hoursFor } = useHackatime()
  const building = getBuildingProjects()
  const featured = getFeaturedProjects().filter(
    (project) => !project.building,
  )

  return (
    <div className="home-page-shell">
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
