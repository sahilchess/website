import PageHeader from '../components/PageHeader'
import { homePageData, homeSections } from '../data/pages/home'
import { getBuildingProjects, getFeaturedProjects } from '../data/pages/projects'

function ProjectRow({ project, index }) {
  return (
    <li className={project.link ? 'home-row has-demo' : 'home-row'}>
      <a
        className="link-row"
        href={project.repoUrl}
        rel="noreferrer"
        target="_blank"
        style={{ '--row-index': index }}
      >
        <span className="link-main">
          <span className="link-title">
            {project.title}
            <span className="link-arrow" aria-hidden="true">↗</span>
          </span>
          <span className="link-desc">{project.description}</span>
        </span>
      </a>
      {project.link ? (
        <a
          aria-label={`${project.linkLabel ?? 'try'}: ${project.title}`}
          className="project-demo row-demo"
          href={project.link}
          rel="noreferrer"
          target="_blank"
        >
          {project.linkLabel ?? 'try'}
        </a>
      ) : null}
    </li>
  )
}

export default function HomePage() {
  const building = getBuildingProjects()
  const featured = getFeaturedProjects().filter(
    (project) => !project.building,
  )

  return (
    <div className="home-page-shell">
      <PageHeader description={homePageData.description} title={homePageData.title} />

      <div className="home-columns">
        <section className="home-column">
          <h2 className="section-label">{homeSections.building.label}</h2>
          <p className="section-note">{homeSections.building.note}</p>
          <ul className="link-list">
            {building.map((project, index) => (
              <ProjectRow index={index} key={project.slug} project={project} />
            ))}
          </ul>
        </section>

        <section className="home-column">
          <h2 className="section-label">{homeSections.projects.label}</h2>
          <p className="section-note">{homeSections.projects.note}</p>
          <ul className="link-list">
            {featured.map((project, index) => (
              <ProjectRow index={index} key={project.slug} project={project} />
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
