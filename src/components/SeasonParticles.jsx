import { useMemo } from 'react'

// How many particles each season drops, and how big they are next to a snowflake.
const seasons = {
  winter: { count: 48, scale: 1 },
  spring: { count: 22, scale: 2.2 },
  summer: { count: 16, scale: 1.2 },
  autumn: { count: 18, scale: 2.6 },
}

export const seasonNames = Object.keys(seasons)

// Lightweight CSS overlay: snow in winter, petals in spring, fireflies in summer,
// leaves in autumn.
// The look of each particle lives in index.css, keyed off data-season on <html>.
export default function SeasonParticles({ season }) {
  const particles = useMemo(() => {
    const { count = 0, scale = 1 } = seasons[season] ?? {}

    return Array.from({ length: count }, (_, id) => ({
      id,
      left: Math.random() * 100,
      size: (2.5 + Math.random() * 4) * scale,
      duration: 8 + Math.random() * 10,
      // Negative delay so particles are already mid-fall on first paint.
      delay: -Math.random() * 18,
      opacity: 0.35 + Math.random() * 0.55,
      drift: (Math.random() - 0.5) * 120,
      // Only fireflies use this: they hover at a height instead of falling.
      height: Math.random() * 80,
    }))
  }, [season])

  if (particles.length === 0) {
    return null
  }

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
            '--height': `${p.height}vh`,
          }}
        />
      ))}
    </div>
  )
}
