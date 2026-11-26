import { useEffect, useRef } from 'react'

// Live background: mellow stage spotlights, as at a film awards night, slowly sweeping the room.
// x: where the lamp hangs, aim: where it points on average, sweep: how far it swings.
const LAMPS = [
  { x: 0.08, aim: 0.55, sweep: 0.38, speed: 0.23, phase: 0, width: 0.34, tint: 'warm', strength: 1 },
  { x: 0.92, aim: 0.4, sweep: 0.4, speed: 0.17, phase: 2.4, width: 0.32, tint: 'warm', strength: 0.85 },
  { x: 0.36, aim: 0.25, sweep: 0.3, speed: 0.29, phase: 4.1, width: 0.2, tint: 'rose', strength: 0.8 },
  { x: 0.68, aim: 0.75, sweep: 0.3, speed: 0.2, phase: 1.3, width: 0.2, tint: 'rose', strength: 0.65 },
]
const TINTS = {
  light: { warm: '233, 176, 40', rose: '168, 52, 90' },
  dark: { warm: '255, 214, 130', rose: '214, 100, 135' },
}
// The canvas is drawn small and stretched to the screen, which keeps the edges of the light soft.
const SCALE = 0.25

export function Backdrop() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const g = cv.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    const size = () => {
      w = Math.ceil(window.innerWidth * SCALE)
      h = Math.ceil(window.innerHeight * SCALE)
      cv.width = w
      cv.height = h
    }
    size()
    const draw = (now) => {
      const t = still ? 6 : now / 1000
      const dark = document.documentElement.dataset.theme === 'dark'
      const tints = TINTS[dark ? 'dark' : 'light']
      g.clearRect(0, 0, w, h)
      g.globalCompositeOperation = dark ? 'lighter' : 'source-over'
      for (const lamp of LAMPS) {
        const x0 = lamp.x * w
        const y0 = -h * 0.06
        const x1 = (lamp.aim + Math.sin(t * lamp.speed + lamp.phase) * lamp.sweep) * w
        const y1 = h * (0.82 + Math.sin(t * lamp.speed * 0.7 + lamp.phase) * 0.08)
        const rgb = tints[lamp.tint]
        const power = (dark ? 0.15 : 0.2) * lamp.strength
        // several cones of different widths on top of each other give a soft-edged beam
        const beam = g.createLinearGradient(x0, y0, x1, y1)
        beam.addColorStop(0, `rgba(${rgb}, ${power * 0.55})`)
        beam.addColorStop(0.55, `rgba(${rgb}, ${power * 0.28})`)
        beam.addColorStop(1, `rgba(${rgb}, ${power * 0.12})`)
        g.fillStyle = beam
        for (const part of [1, 0.74, 0.5, 0.28]) {
          const half = lamp.width * w * 0.5 * part
          g.beginPath()
          g.moveTo(x0 - 1, y0)
          g.lineTo(x0 + 1, y0)
          g.lineTo(x1 + half, y1)
          g.lineTo(x1 - half, y1)
          g.fill()
        }
        // the pool of light where the beam lands
        const r = lamp.width * w * 0.7
        g.save()
        g.translate(x1, y1)
        g.scale(1, 0.34)
        const pool = g.createRadialGradient(0, 0, 0, 0, 0, r)
        pool.addColorStop(0, `rgba(${rgb}, ${power * 1.1})`)
        pool.addColorStop(0.6, `rgba(${rgb}, ${power * 0.45})`)
        pool.addColorStop(1, `rgba(${rgb}, 0)`)
        g.fillStyle = pool
        g.beginPath()
        g.arc(0, 0, r, 0, Math.PI * 2)
        g.fill()
        g.restore()
      }
      g.globalCompositeOperation = 'source-over'
      if (!still) raf = requestAnimationFrame(draw)
    }
    let raf = requestAnimationFrame(draw)
    const onResize = () => { size(); if (still) draw(0) }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full blur-[3px]" />
}
