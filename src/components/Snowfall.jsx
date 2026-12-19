import { useMemo } from 'react'

// Lightweight CSS snow overlay, only mounted during the winter season.
export default function Snowfall() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2.5 + Math.random() * 4,
        duration: 8 + Math.random() * 10,
        // Negative delay so flakes are already mid-fall on first paint.
        delay: -Math.random() * 18,
        opacity: 0.35 + Math.random() * 0.55,
        drift: (Math.random() - 0.5) * 120,
      })),
    []
  )

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
