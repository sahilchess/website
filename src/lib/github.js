import { useEffect, useState } from 'react'
import { site } from '../data/pages/metadata'

const CACHE_KEY = 'repo-activity'
let request

// One request covers every repo's last push. It is shared by all pages and cached
// for the browser session; if GitHub can't be reached the site just shows nothing.
function loadActivity() {
  request ??= (async () => {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (cached) return JSON.parse(cached)

    const user = site.github.split('/').pop()
    const response = await fetch(
      `https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`,
    )
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`)

    const repos = await response.json()
    const activity = Object.fromEntries(
      repos.map((repo) => [repo.html_url.toLowerCase(), repo.pushed_at]),
    )
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(activity))
    return activity
  })().catch(() => ({}))

  return request
}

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
  const [activity, setActivity] = useState({})

  useEffect(() => {
    let mounted = true
    loadActivity().then((loaded) => mounted && setActivity(loaded))
    return () => {
      mounted = false
    }
  }, [])

  return (project) => {
    const pushedAt = activity[project.repoUrl.toLowerCase()]
    return pushedAt ? formatAge(pushedAt) : undefined
  }
}
