import { useEffect, useRef, useState } from 'react'
import { useI18n } from './i18n.jsx'

// Opening screen: popcorn falls into a paper bouquet. Tap for more; swipe up or scroll to continue.
const W = 390
const H = 520
const NIGHT = '#2B0A12'
const MAROON = '#6E1A31'
const YELLOW = '#F8CD4B'
const BUTTER = '#FFF4D2'
const CX = W / 2
const RIM = 262 // height where the paper opens
const GRAVITY = 1500
const SIZE = 96 // sprite canvas, in logical units
const R = 22 // popcorn radius inside the sprite

function rng(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

// One popped kernel: overlapping puffs with a single crisp outline.
function makeSprite(seed, scale) {
  const rand = rng(seed)
  const cv = document.createElement('canvas')
  cv.width = cv.height = SIZE * scale
  const g = cv.getContext('2d')
  g.scale(scale, scale)
  g.translate(SIZE / 2, SIZE / 2)
  const puffs = [[0, 0, R * 0.72]]
  const n = 5 + Math.floor(rand() * 2)
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rand() * 0.5
    const d = R * (0.55 + rand() * 0.2)
    puffs.push([Math.cos(a) * d, Math.sin(a) * d, R * (0.4 + rand() * 0.18)])
  }
  const disc = (x, y, r, colour) => {
    g.fillStyle = colour
    g.beginPath()
    g.arc(x, y, r, 0, Math.PI * 2)
    g.fill()
  }
  puffs.forEach(([x, y, r]) => disc(x, y, r + 2.4, NIGHT))
  puffs.forEach(([x, y, r]) => disc(x, y, r, BUTTER))
  // butter patches
  disc(R * 0.18, R * 0.22, R * 0.34, YELLOW)
  disc(-R * 0.28, R * 0.08, R * 0.22, YELLOW)
  disc(R * 0.05, -R * 0.02, R * 0.3, BUTTER)
  // creases
  g.strokeStyle = NIGHT
  g.lineWidth = 1.6
  g.lineCap = 'round'
  puffs.slice(1, 4).forEach(([x, y, r]) => {
    const a = Math.atan2(y, x) + Math.PI
    g.beginPath()
    g.arc(x, y, r * 0.8, a - 0.7, a + 0.5)
    g.stroke()
  })
  disc(-R * 0.05, R * 0.2, 3, '#B0702A')
  return cv
}

// Resting places for the pile: a dome that fills from the bottom up.
function makeSlots() {
  const rand = rng(11)
  const slots = []
  for (let row = 0; row < 9; row++) {
    const y = RIM + 62 - row * 25
    const half = row < 4 ? 64 + row * 22 : 150 - (row - 3) * 23
    const count = Math.max(1, Math.round((half * 2) / 31))
    for (let i = 0; i < count; i++) {
      const f = count === 1 ? 0.5 : i / (count - 1)
      slots.push({
        x: CX - half + f * half * 2 + (rand() - 0.5) * 12,
        y: y + (rand() - 0.5) * 12 + Math.pow((f - 0.5) * 2, 2) * 14,
      })
    }
  }
  return slots
}

function shape(g, points, fill) {
  g.beginPath()
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
  g.closePath()
  g.fillStyle = fill
  g.fill()
  g.strokeStyle = NIGHT
  g.lineWidth = 3
  g.lineJoin = 'round'
  g.stroke()
}

// The inside of the paper, behind the popcorn.
function drawBack(g) {
  shape(g, [[28, 168], [92, 212], [136, 150], [CX, 205], [262, 140], [300, 214], [364, 172], [300, RIM + 60], [90, RIM + 60]], '#FFFFFF')
}

// The front folds of the paper and the ribbon, over the popcorn.
function drawFront(g) {
  const tip = [CX, 505]
  // paper tail below the tie
  shape(g, [[CX - 26, 430], [CX + 26, 430], [CX + 62, 512], [CX + 20, 496], [CX, 516], [CX - 24, 494], [CX - 60, 510]], YELLOW)
  // striped popcorn paper cone
  const cone = [[40, 222], [120, 282], [CX, 300], [275, 276], [350, 226], [CX + 26, 438], [CX - 26, 438]]
  shape(g, cone, '#FFFFFF')
  g.save()
  g.beginPath()
  cone.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
  g.clip()
  g.fillStyle = YELLOW
  for (let i = -5; i <= 5; i += 2) {
    g.beginPath()
    g.moveTo(tip[0], tip[1])
    g.lineTo(CX + i * 42 - 19, 190)
    g.lineTo(CX + i * 42 + 19, 190)
    g.fill()
  }
  g.restore()
  g.beginPath()
  cone.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
  g.closePath()
  g.stroke()
  // overlapping fold
  shape(g, [[40, 222], [132, 318], [CX + 40, 390], [CX + 26, 438], [CX - 26, 438]], YELLOW)
  shape(g, [[350, 226], [292, 330], [CX + 6, 438], [CX + 26, 438]], '#FFFFFF')
  // ribbon and bow
  shape(g, [[CX - 36, 414], [CX + 36, 414], [CX + 30, 442], [CX - 30, 442]], MAROON)
  shape(g, [[CX - 8, 428], [CX - 78, 392], [CX - 84, 452]], MAROON)
  shape(g, [[CX + 8, 428], [CX + 78, 392], [CX + 84, 452]], MAROON)
  shape(g, [[CX - 10, 436], [CX - 44, 492], [CX - 24, 486], [CX - 16, 504], [CX + 2, 440]], MAROON)
  shape(g, [[CX + 10, 436], [CX + 40, 480], [CX + 22, 478], [CX + 14, 494], [CX - 2, 440]], MAROON)
  g.fillStyle = MAROON
  g.beginPath()
  g.roundRect(CX - 15, 413, 30, 30, 8)
  g.fill()
  g.strokeStyle = YELLOW
  g.lineWidth = 2
  g.stroke()
}

export function Opening({ c }) {
  const { lang, setLang } = useI18n()
  const canvasRef = useRef(null)
  const addRef = useRef(null)
  const [full, setFull] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const scale = Math.min(window.devicePixelRatio || 1, 3)
    canvas.width = W * scale
    canvas.height = H * scale
    const g = canvas.getContext('2d')
    const sprites = [3, 17, 29, 41, 53, 67].map((s) => makeSprite(s, scale))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rand = rng(5)
    const slots = makeSlots()
    const kernels = slots.map((s, i) => ({
      tx: s.x, ty: s.y,
      x: s.x + (rand() - 0.5) * 70, y: -60 - rand() * 80,
      vy: 120, delay: reduced ? 0 : 0.25 + i * 0.034 + rand() * 0.12,
      rot: rand() * 6.28, spin: (rand() - 0.5) * 9,
      size: 0.82 + rand() * 0.3, sprite: i % sprites.length,
      bounced: false, done: false,
    }))
    // a few strays that miss the bouquet and settle at its foot
    ;[[48, 474], [92, 486], [318, 482], [352, 462]].forEach(([x, y], i) => {
      kernels.push({ tx: x, ty: y, x, y: -60, vy: 60, delay: 1.2 + i * 0.7, rot: i, spin: 5 - i * 2.5, size: 0.7, sprite: i, bounced: false, done: false, loose: true })
    })
    if (reduced) kernels.forEach((k) => { k.x = k.tx; k.y = k.ty; k.done = true })

    // tapping drops one more kernel on top of the heap
    addRef.current = (x) => {
      const tx = Math.max(100, Math.min(290, x))
      const ty = 128 + Math.pow((tx - CX) / 100, 2) * 80 + Math.random() * 18
      kernels.push({ tx, ty, x, y: -40, vy: 80, delay: 0, rot: Math.random() * 6.28, spin: (Math.random() - 0.5) * 10, size: 0.8 + Math.random() * 0.25, sprite: Math.floor(Math.random() * sprites.length), bounced: false, done: false })
      if (kernels.length > 220) kernels.splice(slots.length + 4, 1)
    }

    const draw = (k) => {
      g.save()
      g.translate(k.x, k.y)
      g.rotate(k.rot)
      const s = SIZE * k.size
      g.drawImage(sprites[k.sprite], -s / 2, -s / 2, s, s)
      g.restore()
    }

    let raf = 0
    let last = null
    let clock = 0
    let announced = false
    const frame = (now) => {
      const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.033)
      last = now
      clock += dt
      for (const k of kernels) {
        if (k.done) continue
        if (k.delay > 0) { k.delay -= dt; continue }
        k.vy += GRAVITY * dt
        k.y += k.vy * dt
        k.x += (k.tx - k.x) * Math.min(1, dt * 5)
        k.rot += k.spin * dt
        if (k.y >= k.ty) {
          k.y = k.ty
          if (!k.bounced) { k.bounced = true; k.vy = -k.vy * 0.2; k.spin *= 0.35 } else { k.done = true; k.x = k.tx }
        }
      }
      g.setTransform(scale, 0, 0, scale, 0, 0)
      g.clearRect(0, 0, W, H)
      drawBack(g)
      const visible = kernels.filter((k) => k.delay <= 0 || k.done)
      visible.filter((k) => !k.loose).forEach(draw)
      drawFront(g)
      visible.filter((k) => k.loose).forEach(draw)
      if (!announced && (reduced || kernels.slice(0, slots.length).filter((k) => k.done).length > slots.length * 0.8)) {
        announced = true
        setFull(true)
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Swipe up, scroll down or press a key to move on.
  const go = c.go
  const touchY = useRef(null)
  const left = useRef(false)
  const leave = () => {
    if (left.current) return
    left.current = true
    go('intro')
  }
  useEffect(() => {
    const started = Date.now()
    const onWheel = (e) => { if (e.deltaY > 24 && Date.now() - started > 900) leave() }
    const onKey = (e) => { if (['ArrowDown', 'PageDown'].includes(e.key)) leave() }
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('wheel', onWheel); window.removeEventListener('keydown', onKey) }
  }, [])

  const drop = (e) => {
    const box = canvasRef.current.getBoundingClientRect()
    const x = ((e.clientX - box.left) / box.width) * W
    for (let i = 0; i < 3; i++) addRef.current?.(x + (i - 1) * 24)
  }

  return (
    <div
      className="flex h-[100dvh] select-none flex-col overflow-hidden bg-bg text-ink"
      style={{ touchAction: 'none' }}
      onTouchStart={(e) => { touchY.current = e.touches[0].clientY }}
      onTouchEnd={(e) => { if (touchY.current !== null && touchY.current - e.changedTouches[0].clientY > 60) leave() }}
    >
      <div className="flex items-center justify-between px-6 pt-5">
        <div className="flex items-center gap-2.5">
          <img src="/logo.svg" alt="" className="h-10 w-10" />
          <span className="font-logo text-sm font-light uppercase tracking-[0.18em]">Plus One Cinema</span>
        </div>
        <button onClick={() => setLang(lang === 'en' ? 'es' : 'en')} className="py-2 pl-4 text-sm font-bold underline decoration-yellow decoration-2 underline-offset-4">
          {lang === 'en' ? 'Español' : 'English'}
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-end justify-center" onPointerDown={drop}>
        <canvas ref={canvasRef} role="img" aria-label={lang === 'es' ? 'Un ramo de palomitas' : 'A bouquet of popcorn'} className="h-full max-h-[520px] w-full object-contain object-bottom" />
      </div>

      <h1 className="mt-4 overflow-hidden px-4 text-center font-logo uppercase leading-[1.15]" aria-label="#PopcornNotRoses">
        <span className={`block text-[52px] font-light tracking-[0.04em] text-act transition-transform duration-700 ease-out ${full ? 'translate-y-0' : 'translate-y-full'}`}>#Popcorn</span>
      </h1>
      <div className="overflow-hidden px-4 text-center font-logo uppercase leading-[1.05]" aria-hidden="true">
        <span className={`block text-[52px] font-light tracking-[0.04em] text-ink transition-transform delay-150 duration-700 ease-out ${full ? 'translate-y-0' : 'translate-y-full'}`}>Not Roses</span>
      </div>

      <button onClick={leave} className="mx-auto mt-3 flex flex-col items-center gap-2 px-6 pt-1 text-sm font-bold">
        {lang === 'es' ? 'Desliza hacia arriba' : 'Swipe up'}
        <span className="swipe-line block h-8 w-0.5 bg-act" />
      </button>
      <div className="h-6" />
    </div>
  )
}
