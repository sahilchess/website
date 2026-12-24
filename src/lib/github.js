import { site } from '../data/pages/metadata'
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

// Returns a lookup from a project to "pushed 2d ago", or undefined until GitHub answers.
export function useRepoActivity() {
  const activity = useActivity()

  return (project) => {
    const pushedAt = activity[project.repoUrl.toLowerCase()]
    return pushedAt ? formatAge(pushedAt) : undefined
  }
}
