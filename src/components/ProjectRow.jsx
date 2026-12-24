// One project in a list: title and description link to the repo, with an optional
// hours badge by the title and a tag, last-push note, and demo button on the right.
// Used by the home and projects pages.
export default function ProjectRow({ project, hours, tag, updated, ...itemProps }) {
  const demoLabel = project.linkLabel ?? 'try'
  // Embedded games open on the site; every other demo opens in a new tab.
  const demoLink = project.embed
    ? { href: `/play/${project.slug}` }
    : { href: project.link, rel: 'noreferrer', target: '_blank' }

  return (
    <li className="project-item" {...itemProps}>
      <div className="project-row">
        <a className="project-main" href={project.repoUrl} rel="noreferrer" target="_blank">
          <span className="link-title">
            {project.title}
            <span className="link-arrow" aria-hidden="true">↗</span>
            {hours ? (
              <span className="project-hours" title="Coding time tracked with Hackatime">
                {hours} logged
              </span>
            ) : null}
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
              {...demoLink}
            >
              {demoLabel}
            </a>
          ) : null}
        </span>
      </div>
    </li>
  )
}
