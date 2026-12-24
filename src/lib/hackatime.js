import { site } from '../data/pages/metadata'
import { createSessionData } from './sessionData'

// Hackatime tracks time per folder name, so one project is often split across
// spellings ("Pokemon Hackpad", "Pokemon-Hackpad"). Comparing names without
// case, spaces, or punctuation merges those automatically.
const normalize = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '')

// One request to the public stats covers the total, the streak, and every project.
const useStats = createSessionData(
  'hackatime-stats',
  async () => {
    const response = await fetch(
      `https://hackatime.hackclub.com/api/v1/users/${site.hackatime}/stats?features=projects&limit=1000`,
    )
    if (!response.ok) throw new Error(`Hackatime answered ${response.status}`)

    const { data } = await response.json()
    const seconds = {}
    for (const project of data.projects) {
      const name = normalize(project.name)
      seconds[name] = (seconds[name] ?? 0) + project.total_seconds
    }
    return { total: data.total_seconds, streak: data.streak, seconds }
  },
  null,
)

// "56h" for big totals, "6h 22m" while the minutes still matter.
function formatHours(seconds) {
  const hours = seconds / 3600
  const minutes = Math.floor((seconds % 3600) / 60)
  return hours >= 10 || minutes === 0
    ? `${Math.round(hours)}h`
    : `${Math.floor(hours)}h ${minutes}m`
}

// Coding time from Hackatime: the all-time total, the current streak, and a
// lookup from a project to its logged hours. Everything is undefined until
// Hackatime answers, and projects with under an hour logged stay blank.
export function useHackatime() {
  const stats = useStats()

  return {
    total: stats ? formatHours(stats.total) : undefined,
    streak: stats?.streak,
    hoursFor(project) {
      // A project counts time under its repo name plus any extra names it lists.
      const names = [project.repoUrl.split('/').pop(), ...(project.hackatime ?? [])]
      const logged = [...new Set(names.map(normalize))].reduce(
        (sum, name) => sum + (stats?.seconds[name] ?? 0),
        0,
      )
      return logged >= 3600 ? formatHours(logged) : undefined
    },
  }
}
