import { useEffect, useRef, useState } from 'react'

// "Lost cursor": a one-button game for the not-found page. The site's cursor
// block runs along a line of code and has to clear the stray characters in its
// way. Space, the up arrow, or a tap jumps; holding jumps higher; a second
// press in the air jumps once more. Floating comments are for running under.
const HEIGHT = 190
const GROUND = 150
const PLAYER = { x: 48, width: 12, height: 24 }
const GLYPHS = [';', '{}', '404', '</>', '#', 'null', '&&', '!', '[]', '??']
const SIZES = [22, 34, 50]
const FONT = "'Google Sans Code', monospace"
const BEST_KEY = 'lost-cursor-best'

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0
  } catch {
    return 0
  }
}

export default function LostCursor() {
  const canvasRef = useRef(null)
  // Shown under the game (and read out by screen readers) after each run.
  const [result, setResult] = useState('')

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const game = { state: 'idle', best: readBest(), obstacles: [] }
    let width = 0
    let frameId = 0
    let lastFrame = 0
    let endedAt = 0

    const column = () => Math.floor(game.distance / 12)

    function start() {
      Object.assign(game, {
        state: 'running',
        obstacles: [],
        distance: 0,
        speed: 270,
        untilNext: 320,
        y: 0,
        velocity: 0,
        jumps: 0,
        held: false,
      })
      setResult('')
      lastFrame = performance.now()
      frameId = requestAnimationFrame(frame)
    }

    function press() {
      if (game.state !== 'running') {
        // A short pause keeps the press that ended a run from starting the next one.
        if (performance.now() - endedAt > 400) start()
      } else if (game.jumps < 2) {
        game.velocity = game.jumps === 0 ? 560 : 480
        game.jumps += 1
        game.held = true
      }
    }

    function spawn() {
      const text = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      // Comments float at head height once the run is under way: stay on the ground for those.
      const floating = column() > 60 && Math.random() < 0.2
      const size = floating ? 22 : SIZES[Math.floor(Math.random() * SIZES.length)]
      const label = floating ? '//' : size === 50 ? text[0] : text

      context.font = `700 ${size}px ${FONT}`
      game.obstacles.push({
        text: label,
        size,
        x: width + 20,
        width: context.measureText(label).width,
        height: size * 0.72,
        lift: floating ? PLAYER.height + 12 : 0,
      })
      game.untilNext = game.speed * (0.85 + Math.random() * 0.9) + 60
    }

    function update(seconds) {
      const step = game.speed * seconds
      game.distance += step
      game.speed = Math.min(600, game.speed + 7 * seconds)

      // Rising is slower to stop while the button is held, which makes a longer jump.
      const gravity = game.velocity > 0 ? (game.held ? 1900 : 4600) : 2400
      game.velocity -= gravity * seconds
      game.y = Math.max(0, game.y + game.velocity * seconds)
      if (game.y === 0) {
        game.velocity = 0
        game.jumps = 0
      }

      game.untilNext -= step
      if (game.untilNext <= 0) spawn()
      game.obstacles = game.obstacles.filter((obstacle) => obstacle.x + obstacle.width > -20)

      for (const obstacle of game.obstacles) {
        obstacle.x -= step
        // The hit boxes are a little smaller than what is drawn, in the player's favor.
        const overlapsAcross =
          PLAYER.x + PLAYER.width - 2 > obstacle.x + 2 && PLAYER.x + 2 < obstacle.x + obstacle.width - 2
        const overlapsUp =
          game.y < obstacle.lift + obstacle.height - 3 && game.y + PLAYER.height > obstacle.lift + 3
        if (overlapsAcross && overlapsUp) end()
      }
    }

    function end() {
      game.state = 'over'
      endedAt = performance.now()
      const beaten = column() > game.best
      if (beaten) {
        game.best = column()
        try {
          localStorage.setItem(BEST_KEY, game.best)
        } catch {}
      }
      setResult(
        beaten
          ? `new best: col ${game.best}.`
          : `you made it to col ${column()}. best: col ${game.best}.`,
      )
    }

    function draw() {
      // Colors come from the page, so the game follows the theme and the season.
      const style = getComputedStyle(canvas)
      const accent = style.getPropertyValue('--accent')
      const muted = style.getPropertyValue('--muted')
      const subtle = style.getPropertyValue('--subtle')
      const scale = window.devicePixelRatio || 1

      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.clearRect(0, 0, width, HEIGHT)
      context.textBaseline = 'bottom'

      // The line being run along, with the words it never found scrolling underneath.
      context.fillStyle = subtle
      context.fillRect(0, GROUND, width, 1)
      context.font = `12px ${FONT}`
      const words = 'page not found  ·  '
      const wordsWidth = context.measureText(words).width
      const offset = -((game.distance ?? 0) % wordsWidth)
      for (let x = offset; x < width; x += wordsWidth) context.fillText(words, x, GROUND + 24)

      context.fillStyle = muted
      for (const obstacle of game.obstacles) {
        context.font = `700 ${obstacle.size}px ${FONT}`
        context.fillText(obstacle.text, obstacle.x, GROUND - obstacle.lift + obstacle.size * 0.14)
      }

      context.fillStyle = accent
      context.fillRect(PLAYER.x, GROUND - (game.y ?? 0) - PLAYER.height, PLAYER.width, PLAYER.height)

      context.font = `12px ${FONT}`
      context.fillStyle = subtle
      context.textAlign = 'right'
      const best = game.best ? `   best ${game.best}` : ''
      context.fillText(`ln 404, col ${game.distance ? column() : 0}${best}`, width - 4, 18)

      if (game.state !== 'running') {
        context.textAlign = 'center'
        context.font = `13px ${FONT}`
        context.fillStyle = muted
        const message =
          game.state === 'idle'
            ? 'press space or tap to start'
            : `segfault at col ${column()} · space or tap to retry`
        context.fillText(message, width / 2, 70)
      }
      context.textAlign = 'left'
    }

    function frame(now) {
      // Capped so a stalled tab doesn't teleport the player into something.
      update(Math.min((now - lastFrame) / 1000, 0.033))
      lastFrame = now
      draw()
      if (game.state === 'running') frameId = requestAnimationFrame(frame)
    }

    function resize() {
      const scale = window.devicePixelRatio || 1
      width = canvas.clientWidth
      canvas.width = width * scale
      canvas.height = HEIGHT * scale
      draw()
    }

    function handleKeyDown(event) {
      const jumpKey = event.key === ' ' || event.key === 'ArrowUp'
      if (!jumpKey || event.target.closest('a, button, input, textarea')) return
      // Stops the page from scrolling, including while the key is held.
      event.preventDefault()
      if (!event.repeat) press()
    }

    function handlePointerDown(event) {
      event.preventDefault()
      press()
    }

    const release = () => {
      game.held = false
    }

    const sizeObserver = new ResizeObserver(resize)
    sizeObserver.observe(canvas)
    // Redraw the still frame when the theme or season changes.
    const themeObserver = new MutationObserver(draw)
    themeObserver.observe(document.documentElement, { attributes: true })
    // The first frame can be drawn before the font has loaded.
    document.fonts?.ready.then(draw)

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('keyup', release)
    canvas.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointerup', release)
    window.addEventListener('pointercancel', release)

    return () => {
      cancelAnimationFrame(frameId)
      sizeObserver.disconnect()
      themeObserver.disconnect()
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('keyup', release)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', release)
    }
  }, [])

  return (
    <div className="lost-cursor">
      <canvas
        aria-label="Lost cursor, a small jumping game. Press space or tap to jump over the characters."
        ref={canvasRef}
        role="img"
      />
      <p aria-live="polite" className="section-note">
        {result || 'space, ↑, or tap to jump. hold to go higher, press again in the air for a second jump, and stay down for the // comments.'}
      </p>
    </div>
  )
}
