// One project in a list: title and description link to the repo, with an optional
// tag, last-push note, and demo button on the right. Used by the home and projects pages.
export default function ProjectRow({ project, tag, updated, ...itemProps }) {
  const demoLabel = project.linkLabel ?? 'try'

  return (
    <li className="project-item" {...itemProps}>
      <div className="project-row">
        <a className="project-main" href={project.repoUrl} rel="noreferrer" target="_blank">
          <span className="link-title">
            {project.title}
            <span className="link-arrow" aria-hidden="true">↗</span>
          </span>
          <span className="link-desc">{project.description}</span>
        </a>
        <span className="project-side">
          {tag ? <span className="project-tag">{tag}</span> : null}
          {updated ? <span className="project-tag">{updated}</span> : null}
          {project.link ? (
            <a
              aria-label={`${demoLabel}: ${project.title}`}
              className="project-demo"
              href={project.link}
              rel="noreferrer"
              target="_blank"
            >
              {demoLabel}
            </a>
          ) : null}
        </span>
      </div>
    </li>
  )
}
