import { site } from '../data/pages/metadata'
import { getBuildingProjects } from '../data/pages/projects'
import { createSessionData } from './sessionData'

// One request covers every repo's last push.
const useActivity = createSessionData(
  'repo-activity',
  async () => {
    const user = site.github.split('/').pop()
    const response = await fetch(
      `https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`,
    )
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`)

    const repos = await response.json()
    return Object.fromEntries(
      repos.map((repo) => [repo.html_url.toLowerCase(), repo.pushed_at]),
    )
  },
  {},
)

function formatAge(pushedAt) {
  const days = Math.floor((Date.now() - new Date(pushedAt)) / 86_400_000)

  if (days < 1) return 'pushed today'
  if (days < 7) return `pushed ${days}d ago`
  if (days < 30) return `pushed ${Math.floor(days / 7)}w ago`
  if (days < 365) return `pushed ${Math.floor(days / 30)}mo ago`
  return `pushed ${Math.floor(days / 365)}y ago`
}

// The newest commit message on each in-progress project, one request per repo.
// Automatic backup commits and merges are skipped in favor of the last real one.
const useCommits = createSessionData(
  'latest-commits',
  async () => {
    const entries = await Promise.all(
      getBuildingProjects().map(async (project) => {
        const repo = project.repoUrl.split('github.com/')[1]
        const response = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=5`)
        if (!response.ok) return null

        const message = (await response.json())
          .map((entry) => entry.commit.message.split('\n')[0])
          .find((line) => !/^(WIP: auto-commit|Merge )/.test(line))
        return message ? [project.slug, message] : null
      }),
    )
    return Object.fromEntries(entries.filter(Boolean))
  },
  {},
)

// Returns a lookup from an in-progress project to its latest commit message,
// or undefined until GitHub answers.
export function useLatestCommits() {
  const commits = useCommits()
  return (project) => commits[project.slug]
}

// Returns a lookup from a project to "pushed 2d ago", or undefined until GitHub answers.
export function useRepoActivity() {
  const activity = useActivity()

  return (project) => {
    const pushedAt = activity[project.repoUrl.toLowerCase()]
    return pushedAt ? formatAge(pushedAt) : undefined
  }
}
