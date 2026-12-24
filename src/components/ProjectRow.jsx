import { demoPath } from '../data/pages/projects'

// One project in a list: title and description link to the repo, with an optional
// hours badge by the title, the latest commit message under the description, and
// a tag, last-push note, and demo button on the right.
// Used by the home and projects pages.
export default function ProjectRow({ project, commit, hours, tag, updated, ...itemProps }) {
  const demoLabel = project.linkLabel ?? 'try'
  // Games and boards open on the site; every other demo opens in a new tab.
  const demoLink = demoPath(project)
    ? { href: demoPath(project) }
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
          {commit !== undefined ? (
            // A blank line holds the row's height until GitHub answers.
            <span className="project-commit" title={commit}>
              {commit ? `latest: ${commit}` : '\u00a0'}
            </span>
          ) : null}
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
