import { useEffect, useState } from 'react'

// Builds a hook around one remote request. The result is shared by every
// component and cached for the browser session; if the request fails, the
// hook just keeps returning `fallback` and the site shows nothing extra.
export function createSessionData(key, load, fallback) {
  let request

  function get() {
    request ??= (async () => {
      const cached = sessionStorage.getItem(key)
      if (cached) return JSON.parse(cached)

      const data = await load()
      sessionStorage.setItem(key, JSON.stringify(data))
      return data
    })().catch(() => fallback)

    return request
  }

  return function useSessionData() {
    const [data, setData] = useState(fallback)

    useEffect(() => {
      let mounted = true
      get().then((loaded) => mounted && setData(loaded))
      return () => {
        mounted = false
      }
    }, [])

    return data
  }
}
