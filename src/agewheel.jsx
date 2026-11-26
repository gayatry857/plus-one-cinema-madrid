import { useEffect, useRef } from 'react'

// Age picker bent into a wheel: drag it, flick it and it coasts, then settles on a year.
// Every year that passes the centre gives a click.
const ROW = 22 // degrees of the wheel between two years
const RADIUS = 118 // size of the wheel in pixels
const PX = (RADIUS * ROW * Math.PI) / 180 // finger travel for one year
const TAU = 0.325 // seconds: how long a flick takes to die down
const SHOWN = 4 // years drawn on each side of the centre

let audio = null
function wake() {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)()
    if (audio.state === 'suspended') audio.resume()
  } catch { /* no sound on this device */ }
}
function click() {
  navigator.vibrate?.(4)
  if (!audio || audio.state !== 'running') return
  // a very short, dry tick
  const t = audio.currentTime
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(2100, t)
  osc.frequency.exponentialRampToValueAtTime(900, t + 0.018)
  gain.gain.setValueAtTime(0.09, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.022)
  osc.connect(gain).connect(audio.destination)
  osc.start(t)
  osc.stop(t + 0.025)
}

export function AgeWheel({ value, onChange, min = 18, max = 99, label, suffix }) {
  const box = useRef(null)
  const rows = useRef([])
  const api = useRef(null)
  const change = useRef(onChange)
  change.current = onChange

  useEffect(() => {
    const el = box.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const clamp = (v) => Math.min(max, Math.max(min, v))
    // start a few years short and roll into place, so it is clear that it turns
    let pos = still ? value : clamp(value - 5)
    let speed = 0 // years per second
    let raf = 0
    let last = Math.round(pos)
    let lastClick = 0
    let chosen = value
    let drag = null

    const paint = () => {
      const centre = Math.round(pos)
      const rush = Math.min(1.6, Math.abs(speed) / 14) // extra blur while it spins fast
      rows.current.forEach((row, i) => {
        const year = centre - SHOWN + i
        const away = year - pos
        const angle = away * ROW
        const far = Math.abs(away)
        if (year < min || year > max || Math.abs(angle) > 88) {
          row.style.visibility = 'hidden'
          return
        }
        row.style.visibility = 'visible'
        row.textContent = year
        const focus = Math.max(0, 1 - far)
        row.style.transform = `rotateX(${-angle}deg) translateZ(${RADIUS}px) scale(${0.72 + focus * 0.28})`
        row.style.opacity = String(Math.max(0, 1 - far * 0.23))
        row.style.filter = `blur(${(Math.max(0, far - 0.15) * 0.85 + rush).toFixed(2)}px)`
        row.style.color = far < 0.5 ? 'rgb(var(--ink))' : 'rgb(var(--soft))'
      })
    }
    const passed = () => {
      const now = Math.round(clamp(pos))
      if (now === last) return
      last = now
      const t = performance.now()
      if (t - lastClick > 28) { lastClick = t; click() }
      el.setAttribute('aria-valuenow', String(now))
    }
    const choose = (v) => {
      if (v === chosen) return
      chosen = v
      change.current(v)
    }
    const stop = () => cancelAnimationFrame(raf)

    // Glide from here to a whole year, starting at the speed the finger left it.
    const settle = (target, tau = TAU) => {
      stop()
      const from = pos
      const goal = clamp(Math.round(target))
      if (still) { pos = goal; speed = 0; passed(); paint(); choose(goal); return }
      let start = null
      const step = (now) => {
        start ??= now
        const t = (now - start) / 1000
        const left = (goal - from) * Math.exp(-t / tau)
        pos = goal - left
        speed = left / tau
        passed()
        paint()
        if (Math.abs(left) > 0.004) raf = requestAnimationFrame(step)
        else { pos = goal; speed = 0; paint(); choose(goal) }
      }
      raf = requestAnimationFrame(step)
    }

    const down = (e) => {
      wake()
      stop()
      speed = 0
      try { el.setPointerCapture(e.pointerId) } catch { /* not supported */ }
      drag = { y: e.clientY, from: pos, moved: 0, samples: [{ t: performance.now(), pos }] }
      paint()
    }
    const move = (e) => {
      if (!drag) return
      const dy = e.clientY - drag.y
      drag.moved = Math.max(drag.moved, Math.abs(dy))
      let next = drag.from - dy / PX
      // rubber band past either end
      if (next < min) next = min - (min - next) * 0.3
      if (next > max) next = max + (next - max) * 0.3
      pos = next
      const t = performance.now()
      drag.samples.push({ t, pos })
      while (drag.samples.length > 2 && t - drag.samples[0].t > 90) drag.samples.shift()
      const first = drag.samples[0]
      speed = (pos - first.pos) / Math.max(0.016, (t - first.t) / 1000)
      passed()
      paint()
    }
    const up = (e) => {
      if (!drag) return
      wake()
      const d = drag
      drag = null
      if (d.moved < 6) {
        // a tap on a year above or below turns the wheel to it
        const r = el.getBoundingClientRect()
        settle(pos + Math.round((e.clientY - (r.top + r.height / 2)) / PX), 0.12)
        return
      }
      const paused = performance.now() - d.samples[d.samples.length - 1].t > 90
      const v = paused ? 0 : Math.max(-60, Math.min(60, speed))
      settle(pos + v * TAU, Math.abs(v) < 1 ? 0.09 : TAU)
    }

    let wheelTimer = 0
    const wheel = (e) => {
      e.preventDefault()
      wake()
      stop()
      pos = Math.min(max + 0.4, Math.max(min - 0.4, pos + e.deltaY / (PX * 2.5)))
      passed()
      paint()
      clearTimeout(wheelTimer)
      wheelTimer = setTimeout(() => settle(pos, 0.09), 110)
    }
    const key = (e) => {
      const step = { ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5, Home: min - max, End: max - min }[e.key]
      if (!step) return
      e.preventDefault()
      wake()
      settle(Math.round(pos) + step, 0.09)
    }

    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('wheel', wheel, { passive: false })
    el.addEventListener('keydown', key)
    paint()
    if (!still) settle(value, 0.22)
    api.current = { sync: (v) => { if (!drag && v !== chosen) { chosen = v; settle(v, 0.12) } } }
    return () => {
      stop()
      clearTimeout(wheelTimer)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('wheel', wheel)
      el.removeEventListener('keydown', key)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [min, max])

  // follow changes made elsewhere (such as Start over)
  useEffect(() => { api.current?.sync(value) }, [value])

  return (
    <div
      ref={box}
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      className="glass age-wheel relative h-[236px] w-full cursor-grab select-none overflow-hidden outline-none active:cursor-grabbing"
    >
      <div aria-hidden="true" className="glass glass-on pointer-events-none absolute inset-x-4 top-1/2 h-[58px] -translate-y-1/2" />
      <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 ml-[52px] -translate-y-1/2 text-sm font-semibold text-soft">{suffix}</span>
      <div aria-hidden="true" className="age-drum pointer-events-none absolute inset-0">
        <div className="absolute left-0 right-0 top-1/2" style={{ transformStyle: 'preserve-3d', transform: `translateZ(${-RADIUS}px)` }}>
          {Array.from({ length: SHOWN * 2 + 1 }, (_, i) => (
            <span key={i} ref={(n) => { rows.current[i] = n }} className="age-year font-display" />
          ))}
        </div>
      </div>
    </div>
  )
}
