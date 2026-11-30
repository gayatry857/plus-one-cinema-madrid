import { useEffect, useRef, useState } from 'react'
import { GENRES, FAVOURITES, LANGUAGES, POPCORN, TALK, DRINKS, PEOPLE } from './data.js'
import { useI18n } from './i18n.jsx'
import { PhoneStep } from './otp.jsx'
import { Avatar, Button, Chip, Headline, Icon, Title, Toggle, VerifiedBadge } from './ui.jsx'
import { ArtGlasses, ArtMatch, ArtSeats, ArtTaste } from './art.jsx'

export const QUESTIONS = [
  { key: 'film', options: FAVOURITES.map((f) => f.id), label: (t, v) => t.fav(v, FAVOURITES), chips: true, own: true },
  { key: 'genre', options: GENRES, label: (t, v) => t.genre(v), chips: true },
  { key: 'popcorn', options: POPCORN, label: (t, v) => t('popcorn.' + v) },
  { key: 'talk', options: TALK, label: (t, v) => t('talk.' + v) },
  { key: 'drink', options: DRINKS, label: (t, v) => t('drink.' + v) },
]

/* ---------- intro ---------- */
const STEPS = [ArtTaste, ArtMatch, ArtSeats, ArtGlasses]

// One page: the promise, then the evening as a strip of film, one frame per step, with the drawing sliding into its frame.
export function Intro({ c }) {
  const { t } = useI18n()
  const box = useRef(null)
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in') }),
      { root: box.current, threshold: 0.45 },
    )
    const el = box.current
    el.querySelectorAll('.panel').forEach((p) => seen.observe(p))
    // soft edges show there is more film above or below
    const fade = () => {
      const left = el.scrollHeight - el.clientHeight - el.scrollTop
      el.style.setProperty('--top-fade', Math.min(110, Math.max(0, el.scrollTop)) + 'px')
      el.style.setProperty('--bottom-fade', Math.min(110, Math.max(0, left)) + 'px')
    }
    fade()
    el.addEventListener('scroll', fade, { passive: true })
    return () => seen.disconnect()
  }, [])
  return (
    <div className="screen-enter flex h-[calc(100dvh-120px)] min-h-[520px] flex-col lg:grid lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_auto_1fr] lg:gap-x-16">
      <h1 className="text-[2.4rem] lg:row-start-2 lg:text-6xl"><Headline>{t('intro.1.t')}</Headline></h1>
      <p className="mb-4 mt-2 text-lg text-ink/80 lg:row-start-3 lg:mt-5 lg:text-xl">{t('intro.1.s')}</p>
      <div ref={box} className="film-window min-h-0 flex-1 overflow-y-auto lg:col-start-2 lg:row-span-5 lg:row-start-1">
        <div className="film-strip">
          <div className="film-edge" aria-hidden="true"><span>PLUS ONE CINEMA</span><span>SAFETY FILM</span></div>
          {STEPS.map((Art, n) => (
            <section key={n} className="panel art-frame flex flex-col items-center justify-center gap-2 overflow-hidden px-2 py-3 text-center">
              <div className="flex min-h-0 w-full flex-1 items-center justify-center [&>svg]:h-full [&>svg]:w-full"><Art /></div>
              <h2 className="font-display text-lg leading-tight">{t('step.' + (n + 1))}</h2>
            </section>
          ))}
        </div>
      </div>
      <div className="pt-4 lg:row-start-4 lg:max-w-sm">
        <Button onClick={() => c.go('signup')}>{t('intro.build')}</Button>
      </div>
    </div>
  )
}

/* ---------- sign up ---------- */
export function SignUp({ c }) {
  const { t } = useI18n()
  return (
    <div>
      <Title>{t('su.title')}</Title>
      <NameAge profile={c.profile} setProfile={c.setProfile} />
      <div className="mt-10"><Button disabled={!c.profile.name.trim()} onClick={() => c.go('verify')}>{t('taste.continue')}</Button></div>
    </div>
  )
}

// Ages side by side: swipe or tap, and the strip snaps with the chosen age in the middle.
const AGE_W = 56
function AgeStrip({ value, onChange, label }) {
  const box = useRef(null)
  useEffect(() => { box.current.scrollLeft = (value - 18) * AGE_W }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const clamp = (n) => Math.min(99, Math.max(18, n))
  const go = (n) => box.current.scrollTo({ left: (clamp(n) - 18) * AGE_W, behavior: 'smooth' })
  const scrolled = () => {
    const age = clamp(18 + Math.round(box.current.scrollLeft / AGE_W))
    if (age !== value) { onChange(age); navigator.vibrate?.(4) }
  }
  const key = (e) => {
    const step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]
    if (step) { e.preventDefault(); go(value + step) }
  }
  return (
    <div className="relative mt-2">
      <div ref={box} onScroll={scrolled} onKeyDown={key} role="slider" tabIndex={0} aria-label={label} aria-valuemin={18} aria-valuemax={99} aria-valuenow={value}
        className="flex h-14 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,#000_30%,#000_70%,transparent)]">
        <span className="shrink-0" style={{ width: `calc(50% - ${AGE_W / 2}px)` }} />
        {Array.from({ length: 82 }, (_, i) => i + 18).map((n) => (
          <button key={n} type="button" tabIndex={-1} onClick={() => go(n)} style={{ width: AGE_W }}
            className={`shrink-0 snap-center font-display tabular-nums transition-all ${n === value ? 'text-4xl text-act' : 'text-xl text-soft'}`}>{n}</button>
        ))}
        <span className="shrink-0" style={{ width: `calc(50% - ${AGE_W / 2}px)` }} />
      </div>
      <span aria-hidden="true" className="mx-auto block h-1 w-8 bg-yellow" />
    </div>
  )
}

function NameAge({ profile, setProfile }) {
  const { t } = useI18n()
  const set = (patch) => setProfile((p) => ({ ...p, ...patch }))
  return (
    <div className="space-y-8">
      <section>
        <label className="block font-bold" htmlFor="first-name">{t('form.name')}</label>
        <input id="first-name" autoComplete="off" value={profile.name} onChange={(e) => set({ name: e.target.value.slice(0, 20) })} placeholder={t('form.namePh')} className="field" />
      </section>
      <section>
        <h2 className="mb-3 font-bold">{t('form.gender')}</h2>
        <div className="flex flex-wrap gap-2">
          {['woman', 'man', 'nonbinary', 'private'].map((g) => <Chip key={g} active={profile.gender === g} onClick={() => set({ gender: g })}>{t('gender.' + g)}</Chip>)}
        </div>
      </section>
      <section>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-bold">{t('form.age')}</h2>
          <p className="text-sm text-soft">{t('form.age18')}</p>
        </div>
        <AgeStrip value={profile.age} onChange={(age) => set({ age })} label={t('form.age')} />
      </section>
    </div>
  )
}

/* ---------- verification ---------- */
const DOCS = ['id', 'passport', 'licence']

// Take a picture or choose a file. It is only held in memory to show it back; nothing is sent anywhere.
function Camera({ facing, wide, onReady, onShot, accept, uploadLabel }) {
  const { t } = useI18n()
  const [state, setState] = useState('idle')
  const [shot, setShot] = useState('')
  const [file, setFile] = useState(null) // set when they chose a file instead of using the camera
  const picker = useRef(null)
  const video = useRef(null)
  const stream = useRef(null)
  const alive = useRef(true)
  const mirror = facing === 'user' && !file ? '-scale-x-100' : ''

  const stop = () => {
    stream.current?.getTracks().forEach((tr) => tr.stop())
    stream.current = null
  }
  useEffect(() => {
    alive.current = true
    return () => { alive.current = false; stop() }
  }, [])
  useEffect(() => {
    if (state === 'live' && video.current) {
      video.current.srcObject = stream.current
      video.current.play().catch(() => {})
    }
  }, [state])

  const open = async () => {
    setState('starting')
    onReady(false)
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing }, audio: false })
      if (!alive.current) { s.getTracks().forEach((tr) => tr.stop()); return }
      stream.current = s
      setState('live')
    } catch {
      setState('error')
    }
  }
  const take = () => {
    const v = video.current
    if (!v || !v.videoWidth) return
    const cv = document.createElement('canvas')
    cv.width = v.videoWidth
    cv.height = v.videoHeight
    cv.getContext('2d').drawImage(v, 0, 0)
    const picture = cv.toDataURL('image/jpeg', 0.8)
    setFile(null)
    setShot(picture)
    onShot?.({ src: picture, mirror: facing === 'user' })
    stop()
    setState('shot')
    onReady(true)
  }

  const choose = (e) => {
    const picked = e.target.files?.[0]
    e.target.value = ''
    if (!picked) return
    const reader = new FileReader()
    reader.onload = () => {
      if (!alive.current) return
      const image = picked.type.startsWith('image/')
      stop()
      setFile({ name: picked.name, image })
      setShot(String(reader.result))
      onShot?.(image ? { src: String(reader.result), mirror: false } : null)
      setState('shot')
      onReady(true)
    }
    reader.readAsDataURL(picked)
  }

  return (
    <div>
      <div className={`relative mx-auto mb-4 overflow-hidden bg-night ${wide ? 'aspect-[4/3] w-full' : 'aspect-[3/4] w-4/5'}`}>
        {state === 'live' && <video ref={video} playsInline muted autoPlay className={`h-full w-full object-cover ${mirror}`} />}
        {state === 'shot' && (!file || file.image) && <img src={shot} alt="" className={`h-full w-full ${file ? 'object-contain' : 'object-cover'} ${mirror}`} />}
        {state === 'shot' && file && !file.image && <div className="flex h-full items-center justify-center break-all px-8 text-center font-semibold text-[#fff]">{file.name}</div>}
        {state !== 'live' && state !== 'shot' && (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-[#fff]/70">
            <Icon name="camera" size={40} />
            <span className="text-sm">{state === 'starting' ? t('cam.starting') : state === 'error' ? t('cam.error') : ''}</span>
          </div>
        )}
        {['left-3 top-3 border-l-4 border-t-4', 'right-3 top-3 border-r-4 border-t-4', 'bottom-3 left-3 border-b-4 border-l-4', 'bottom-3 right-3 border-b-4 border-r-4'].map((k) => (
          <span key={k} className={`pointer-events-none absolute h-8 w-8 border-yellow ${k}`} />
        ))}
      </div>
      <div className="space-y-3">
        {state === 'live' && <Button icon="camera" onClick={take}>{t('cam.shot')}</Button>}
        {state === 'shot' && <Button variant="ghost" onClick={() => (file ? picker.current.click() : open())}>{t(file ? 'cam.another' : 'cam.retake')}</Button>}
        {(state === 'idle' || state === 'error') && <Button variant="ghost" icon="camera" onClick={open}>{t('cam.open')}</Button>}
        {state !== 'shot' && <Button variant="ghost" icon="upload" onClick={() => picker.current.click()}>{uploadLabel}</Button>}
        <input ref={picker} type="file" accept={accept} onChange={choose} className="hidden" />
        {state !== 'shot' && <button onClick={() => { stop(); setState('idle'); onReady(true, true) }} className="w-full py-2 text-sm font-semibold text-soft">{t('cam.skip')}</button>}
      </div>
    </div>
  )
}

export function Verify({ c }) {
  const { t } = useI18n()
  const [step, setStep] = useState(0)
  const [doc, setDoc] = useState('id')
  const [ready, setReady] = useState(false)
  const [checks, setChecks] = useState(0)
  const [selfie, setSelfie] = useState(null) // held on this screen only, never saved or sent
  const next = (n) => { setReady(false); setStep(n) }
  const onReady = (ok, skipped) => {
    if (skipped) next(step + 1)
    else setReady(ok)
  }

  useEffect(() => {
    if (step !== 3) return
    setChecks(0)
    const timers = [1, 2, 3].map((n) => setTimeout(() => setChecks(n), n * 1000))
    const done = setTimeout(() => { c.setProfile((p) => ({ ...p, verified: true })); setStep(4) }, 3600)
    return () => { timers.forEach(clearTimeout); clearTimeout(done) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  const bar = (
    <div className="mb-6 flex gap-1">
      {[0, 1, 2, 3].map((n) => <span key={n} className={`h-1 flex-1 ${n <= Math.min(step, 3) ? 'bg-yellow' : 'bg-line'}`} />)}
    </div>
  )
  const demo = (text) => <p className="mb-6 flex gap-3 text-sm font-semibold"><span className="shrink-0 text-act"><Icon name="shield" /></span>{text}</p>

  if (step === 0) return (
    <div key="phone">
      {bar}
      <PhoneStep onDone={() => next(1)} />
    </div>
  )

  if (step === 1) return (
    <div key="id">
      {bar}
      <Title>{t('ver.title')}</Title>
      {demo(t('ver.demo'))}
      <h2 className="mb-3 font-bold">{t('ver.step1')}</h2>
      <div className="mb-4 flex flex-wrap gap-2">{DOCS.map((d) => <Chip key={d} active={doc === d} onClick={() => setDoc(d)}>{t('doc.' + d)}</Chip>)}</div>
      <Camera key="id-cam" facing="environment" wide onReady={onReady} accept="image/*,application/pdf" uploadLabel={t('cam.uploadDoc')} />
      {ready && <div className="mt-3"><Button onClick={() => next(2)}>{t('ver.next')}</Button></div>}
    </div>
  )

  if (step === 2) return (
    <div key="selfie">
      {bar}
      <Title sub={t('ver.step2sub')}>{t('ver.step2')}</Title>
      {demo(t('ver.demoSelfie'))}
      <Camera key="selfie-cam" facing="user" onReady={onReady} onShot={setSelfie} accept="image/*" uploadLabel={t('cam.uploadPhoto')} />
      {ready && <div className="mt-3"><Button onClick={() => next(3)}>{t('ver.check')}</Button></div>}
    </div>
  )

  if (step === 3) return (
    <div className="flex min-h-[60vh] flex-col justify-center">
      <Title>{t('ver.checking')}</Title>
      <div className="mb-8 h-2 bg-line"><div className="load h-full bg-yellow" /></div>
      {['ver.c1', 'ver.c2', 'ver.c3'].map((k, n) => (
        <div key={k} className={`flex items-center justify-between border-b border-line py-4 transition-colors ${checks > n ? 'text-ink' : 'text-soft'}`}>
          {t(k)}<span className={checks > n ? 'text-act' : 'invisible'}><Icon name="check" /></span>
        </div>
      ))}
    </div>
  )

  return (
    <div className="flex min-h-[72vh] flex-col justify-center">
      {/* their own picture as one frame of film */}
      <div className="overflow-hidden">
        <div className="film-strip">
          <div className="film-edge" aria-hidden="true"><span>PLUS ONE CINEMA</span><span>SAFETY FILM</span></div>
          <figure className="art-frame flex flex-col overflow-hidden p-2 text-center" style={{ height: 258 }}>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg bg-night">
              {selfie
                ? <img src={selfie.src} alt="" className={`h-full w-full object-cover ${selfie.mirror ? '-scale-x-100' : ''}`} style={{ filter: 'sepia(0.35) saturate(0.9)' }} />
                : <span className="font-display text-7xl text-[#F6E6C4]">{c.profile.name.trim().charAt(0).toUpperCase()}</span>}
            </div>
            <figcaption className="truncate pt-2 font-display text-lg leading-tight">{[c.profile.name.trim(), c.profile.age].filter(Boolean).join(', ')}</figcaption>
          </figure>
        </div>
      </div>
      <h1 className="mt-8 text-center text-[2.4rem]"><Headline>{t('ver.done')}</Headline></h1>
      <p className="mt-3 text-center text-lg text-ink/80">{t('ver.doneText')}</p>
      <div className="mt-10"><Button onClick={() => c.go('questions', true)}>{t('step.1')}</Button></div>
    </div>
  )
}

/* ---------- taste questions ---------- */
export function QuestionField({ q, profile, setProfile, showTitle = true }) {
  const { t } = useI18n()
  const val = profile.answers[q.key]
  const pick = (v) => setProfile((p) => ({ ...p, answers: { ...p.answers, [q.key]: v } }))
  const custom = q.own && !q.options.includes(val) ? val : ''
  return (
    <section>
      {showTitle && <h2 className="mb-3 font-bold">{t('q.' + q.key)}</h2>}
      {q.chips ? (
        <div className="flex flex-wrap gap-2">{q.options.map((o) => <Chip key={o} active={val === o} onClick={() => pick(o)}>{q.label(t, o)}</Chip>)}</div>
      ) : (
        <div className="space-y-2">
          {q.options.map((o) => (
            <Chip key={o} active={val === o} onClick={() => pick(o)} className="w-full !min-h-[52px] text-lg">{q.label(t, o)}</Chip>
          ))}
        </div>
      )}
      {q.own && (
        <div className="mt-5">
          <label className="block text-sm font-bold" htmlFor="own-film">{t('q.own')}</label>
          <input id="own-film" autoComplete="off" value={custom} onChange={(e) => pick(e.target.value.slice(0, 40))} className="field" />
        </div>
      )}
    </section>
  )
}

export function Questions({ c }) {
  const { t } = useI18n()
  const [i, setI] = useState(0)
  const q = QUESTIONS[i]
  return (
    <div>
      <div className="mb-5 flex gap-1">{QUESTIONS.map((_, n) => <span key={n} className={`h-1 flex-1 ${n <= i ? 'bg-yellow' : 'bg-line'}`} />)}</div>
      <p className="mb-2 text-sm text-soft">{t('q.progress', { n: i + 1 })}</p>
      <h1 className="mb-6 text-[2.2rem]"><Headline>{t('q.' + q.key)}</Headline></h1>
      <div key={i} className="screen-enter"><QuestionField q={q} profile={c.profile} setProfile={c.setProfile} showTitle={false} /></div>
      <div className="mt-8 flex gap-3">
        {i > 0 && <Button variant="ghost" className="!w-auto" onClick={() => setI(i - 1)}>{t('back')}</Button>}
        <Button disabled={!String(c.profile.answers[q.key]).trim()} onClick={() => (i < QUESTIONS.length - 1 ? setI(i + 1) : c.go('prefs'))}>{i < QUESTIONS.length - 1 ? t('q.next') : t('q.done')}</Button>
      </div>
    </div>
  )
}

/* ---------- preferences ---------- */
function DualRange({ min, max, lo, hi, onChange }) {
  const pct = (v) => ((v - min) / (max - min)) * 100
  return (
    <div>
      <div className="dual-range">
        <div className="absolute left-0 right-0 top-[16px] h-1 bg-line" />
        <div className="absolute top-[16px] h-1 bg-yellow" style={{ left: pct(lo) + '%', right: 100 - pct(hi) + '%' }} />
        <input type="range" min={min} max={max} value={lo} aria-label="Minimum age" onChange={(e) => onChange(Math.min(Number(e.target.value), hi - 1), hi)} />
        <input type="range" min={min} max={max} value={hi} aria-label="Maximum age" onChange={(e) => onChange(lo, Math.max(Number(e.target.value), lo + 1))} />
      </div>
      <div className="mt-1 flex justify-between text-xs text-soft"><span>{min}</span><span>{max}+</span></div>
    </div>
  )
}

export function PrefsForm({ c }) {
  const { t } = useI18n()
  const { profile, setProfile } = c
  const set = (patch) => setProfile((p) => ({ ...p, ...patch }))
  const toggleLang = (l) => setProfile((p) => ({ ...p, languages: p.languages.includes(l) ? p.languages.filter((x) => x !== l) : [...p.languages, l] }))
  return (
    <div className="space-y-8">
      <section>
        <h2 className="mb-1 font-bold">{t('form.range')}</h2>
        <p className="mb-2 text-sm text-soft">{t('form.rangeText', { a: profile.ageMin, b: profile.ageMax })}</p>
        <DualRange min={18} max={65} lo={profile.ageMin} hi={profile.ageMax} onChange={(a, b) => set({ ageMin: a, ageMax: b })} />
      </section>
      <section>
        <h2 className="mb-3 font-bold">{t('pf.mode')}</h2>
        {[['one', 'pf.one', 'pf.oneS'], ['group', 'pf.group', 'pf.groupS']].map(([k, a, b]) => (
          <Chip key={k} active={profile.mode === k} onClick={() => set({ mode: k })} className="mb-2 w-full !min-h-[60px]" sub={t(b)}>{t(a)}</Chip>
        ))}
      </section>
      {profile.gender !== 'woman' && (
        <section>
          <h2 className="mb-1 font-bold">{t('form.show')}</h2>
          <p className="mb-3 text-sm text-soft">{t('form.showSub')}</p>
          <div className="flex flex-wrap gap-2">
            {['women', 'men', 'everyone'].map((k) => <Chip key={k} active={profile.interestedIn === k} onClick={() => set({ interestedIn: k })}>{t('form.' + k)}</Chip>)}
          </div>
        </section>
      )}
      <section>
        {profile.gender === 'woman' && (
          <div className="border-b border-line py-4"><Toggle on={profile.womenOnly} onChange={(v) => set({ womenOnly: v })} label={t('pf.women')} sub={t('pf.womenS')} /></div>
        )}
        <div className="border-b border-line py-4"><Toggle on={profile.voseOnly} onChange={(v) => set({ voseOnly: v })} label={t('pf.vose')} sub={t('pf.voseS')} /></div>
      </section>
      <section>
        <h2 className="mb-1 font-bold">{t('form.langs')}</h2>
        <p className="mb-3 text-sm text-soft">{t('form.langsHint')}</p>
        <div className="flex flex-wrap gap-2">{LANGUAGES.map((l) => <Chip key={l} active={profile.languages.includes(l)} onClick={() => toggleLang(l)}>{t.lang(l)}</Chip>)}</div>
      </section>
    </div>
  )
}

export function Prefs({ c }) {
  const { t } = useI18n()
  return (
    <div>
      <Title sub={t('pf.sub')}>{t('pf.title')}</Title>
      <PrefsForm c={c} />
      <div className="mt-8"><Button onClick={() => c.go('films', true)}>{t('ver.pick')}</Button></div>
    </div>
  )
}

/* ---------- profile ---------- */
function PopcornCode({ c }) {
  const { t } = useI18n()
  const [code, setCode] = useState('')
  return (
    <section className="-mx-5 bg-yellow px-5 py-6 text-night">
      <h2 className="font-sans font-semibold tracking-tight text-2xl">{t('pc.title')}</h2>
      <p className="mb-3 text-sm">{t('pc.sub')}</p>
      {c.popcorn ? (
        <div className="screen-enter space-y-1 font-semibold">
          <div className="font-bold">{t('pc.done')}</div>
          <div className="flex items-center gap-2"><Icon name="check" size={16} />{t('pc.perk1')}</div>
          <div className="flex items-center gap-2"><Icon name="check" size={16} />{t('pc.perk2')}</div>
        </div>
      ) : (
        <>
          <input aria-label={t('pc.ph')} value={code} onChange={(e) => setCode(e.target.value.slice(0, 20))} placeholder={t('pc.ph')} className="field !border-night !text-night placeholder:!text-night/50" />
          <div className="mt-3"><Button variant="dark" disabled={!code.trim()} onClick={() => c.setPopcorn(true)}>{t('pc.btn')}</Button></div>
        </>
      )}
    </section>
  )
}

export function Profile({ c }) {
  const { t } = useI18n()
  const p = c.profile
  const buddies = c.buddies.map((id) => PEOPLE.find((x) => x.id === id)).filter(Boolean)
  const heading = 'mb-4 font-sans font-semibold tracking-tight text-2xl text-act'
  return (
    <div>
      <Title sub={t('profile.sub')}>{t('profile.title')}</Title>
      <div className="mb-8 flex items-center justify-between border-y border-line py-4">
        <div>
          <div className="font-bold">{p.name || t('profile.you')}, {p.age}</div>
          <div className="text-sm text-soft">{p.verified ? t('profile.checked') : t('profile.not')}</div>
        </div>
        {p.verified ? <VerifiedBadge /> : <button onClick={() => c.go('verify')} className="bg-yellow px-4 py-2 text-sm font-bold text-night">{t('profile.verify')}</button>}
      </div>

      <div className="space-y-10">
        <NameAge profile={p} setProfile={c.setProfile} />
        <div className="space-y-6">
          <h2 className={heading}>{t('q.title').replace(/[[\]]/g, '')}</h2>
          {QUESTIONS.map((q) => <QuestionField key={q.key} q={q} profile={p} setProfile={c.setProfile} />)}
        </div>
        <div>
          <h2 className={heading}>{t('pf.title').replace(/[[\]]/g, '')}</h2>
          <PrefsForm c={c} />
        </div>
        <section>
          <h2 className={heading}>{t('profile.buddies')}</h2>
          {buddies.length === 0 ? <p className="text-sm text-soft">{t('profile.noBuddies')}</p> : buddies.map((b) => (
            <div key={b.id} className="flex items-center gap-3 border-b border-line py-3">
              <Avatar name={b.name} color={b.color} size={48} />
              <div className="flex-1 font-bold">{b.name}, {b.age}</div>
              <button onClick={() => { c.setBuddyId(b.id); c.go('films') }} className="bg-yellow px-4 py-2 text-sm font-bold text-night">{t('profile.again')}</button>
            </div>
          ))}
        </section>
        <PopcornCode c={c} />
      </div>
      <div className="mt-8"><Button onClick={() => c.back()}>{t('profile.save')}</Button></div>
    </div>
  )
}
