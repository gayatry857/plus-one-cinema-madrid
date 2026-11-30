import { useState } from 'react'
import { createPortal } from 'react-dom'
import { initials } from './data.js'
import { useI18n } from './i18n.jsx'

const PATHS = {
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  back: <path d="M15 5l-7 7 7 7" />,
  check: <path d="M5 13l4 4L19 7" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  pin: (<><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  ticket: <path d="M3 7h18v4a2 2 0 000 4v4H3v-4a2 2 0 000-4V7z" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />,
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0116 0" /></>),
  camera: (<><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />,
  flag: <path d="M5 21V4M5 4h12l-2 4 2 4H5" />,
  refresh: <path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7" />,
  upload: <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />,
  share: <path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2" />,
  chat: <path d="M4 5h16v11H9l-5 4V5z" />,
  calendar: <path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" />,
  wallet: (<><path d="M3 7h18v13H3zM3 7l13-3v3" /><path d="M16 13h3" /></>),
  help: (<><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 113.5 2.3c-.8.4-1 .9-1 1.7M12 17h.01" /></>),
  glass: <path d="M5 4h14l-7 9-7-9zM12 13v7M8 20h8" />,
}

export function Icon({ name, size = 22, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}

// Replace public/logo.svg to change the logo (header, splash and browser tab icon).
export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <img src="/logo.svg" alt="" className="h-9 w-9" />
      <div className="flex flex-col items-start leading-none">
        <span className="whitespace-nowrap font-logo text-[15px] font-light uppercase tracking-[0.16em] text-ink">Plus One</span>
        <span className="mt-1 font-logo text-[9px] font-medium uppercase tracking-[0.52em] text-act">Cinema</span>
      </div>
    </div>
  )
}

export function Button({ children, onClick, variant = 'primary', disabled, className = '', icon }) {
  const styles = {
    primary: 'glass-act disabled:opacity-45',
    ghost: 'glass text-ink disabled:opacity-50',
    dark: 'glass text-ink',
    danger: 'text-soft underline underline-offset-4',
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex min-h-[54px] w-full items-center justify-center gap-2 px-6 text-base font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed ${styles[variant]} ${className}`}
    >
      {icon && <Icon name={icon} size={20} />}
      {children}
    </button>
  )
}

// A choice: a glass tile that turns yellow with a tick when picked.
export function Chip({ children, active, onClick, className = '', sub }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className={`glass flex min-h-[48px] items-center justify-between gap-3 px-4 py-2 text-left text-base font-semibold transition active:scale-[0.97] ${active ? 'glass-on' : ''} ${className}`}>
      <span>
        {children}
        {sub && <span className="block text-sm font-medium opacity-70">{sub}</span>}
      </span>
      {active && <Icon name="check" size={18} className="shrink-0" />}
    </button>
  )
}

export function VerifiedBadge() {
  const { t } = useI18n()
  return (
    <span className="inline-flex items-center gap-1 text-sm font-bold text-act">
      <Icon name="check" size={16} /> {t('verified')}
    </span>
  )
}

export function LangSwitch() {
  const { lang, setLang } = useI18n()
  return (
    <div className="inline-flex text-sm font-bold">
      {['en', 'es'].map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-label={l === 'en' ? 'English' : 'Español'} className={`min-h-[40px] px-3 ${lang === l ? 'marked' : 'text-soft'}`}>{l.toUpperCase()}</button>
      ))}
    </div>
  )
}

// One-tap language toggle for the header: shows the language you would switch to.
export function LangToggle() {
  const { lang, setLang } = useI18n()
  const next = lang === 'en' ? 'es' : 'en'
  return (
    <button onClick={() => setLang(next)} aria-label={next === 'es' ? 'Español' : 'English'} className="h-10 px-1.5 text-sm font-bold text-ink underline decoration-yellow decoration-2 underline-offset-4">
      {next.toUpperCase()}
    </button>
  )
}

export function Avatar({ name, color, size = 56 }) {
  return (
    <div className="flex shrink-0 items-center justify-center font-sans font-semibold text-[#fff]" style={{ width: size, height: size, background: color, fontSize: size * 0.52 }}>
      {initials(name)}
    </div>
  )
}

// On/off switch drawn as a cinema seat that fills when on.
export function Toggle({ on, onChange, label, sub }) {
  return (
    <button onClick={() => onChange(!on)} role="switch" aria-checked={on} className="flex w-full items-center justify-between gap-4 text-left">
      <span>
        <span className="block font-semibold text-ink">{label}</span>
        {sub && <span className="mt-0.5 block text-sm text-soft">{sub}</span>}
      </span>
      <svg viewBox="0 0 48 52" className="h-14 w-12 shrink-0" aria-hidden="true">
          <g fill={on ? '#F8CD4B' : 'none'} stroke={on ? '#F8CD4B' : '#948a8d'} strokeWidth="3" strokeLinejoin="round">
            <path d="M9 30 V14 Q9 3 20 3 H28 Q39 3 39 14 V30Z" />
            <path d="M3 33 H45 V43 H3Z" />
            <path d="M10 43 V50 M38 43 V50" />
          </g>
          {on && <path d="M17 17 l5 5 l10 -10" fill="none" stroke="#2B0A12" strokeWidth="4" />}
        </svg>
    </button>
  )
}

// Bold uppercase headline. Put the key word in [square brackets] to sit it on a yellow block;
// with no brackets the last word is highlighted.
export function Headline({ children, className = '' }) {
  if (typeof children !== 'string') return <span className={className}>{children}</span>
  let pre, hl, post
  const m = children.match(/^(.*?)\[(.+?)\](.*)$/)
  if (m) { [, pre, hl, post] = m } else {
    const i = children.lastIndexOf(' ')
    pre = i >= 0 ? children.slice(0, i + 1) : ''
    hl = i >= 0 ? children.slice(i + 1) : children
    post = ''
  }
  return (
    <span className={`font-display leading-[1.1] ${className}`}>
      {pre}<span className="text-act">{hl}</span>{post}
    </span>
  )
}

export function Title({ children, sub }) {
  return (
    <div className="mb-6">
      <h1 className="text-[2.4rem] text-ink"><Headline>{children}</Headline></h1>
      {sub && <p className="mt-3 text-base text-soft">{sub}</p>}
    </div>
  )
}

export function Poster({ film, className = '' }) {
  const { lang } = useI18n()
  if (film.poster) {
    return (
      <div className={`flex overflow-hidden ${className}`} style={{ background: film.grad[0] }}>
        <img src={film.poster} alt="" loading="lazy" className="h-full w-auto shrink-0 object-cover" style={{ aspectRatio: '7 / 10' }} />
        <span className="self-end p-4 font-sans text-2xl font-semibold leading-tight tracking-tight text-[#fff]">{film.title[lang]}</span>
      </div>
    )
  }
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: film.grad[0] }}>
      <div className="absolute -right-10 top-0 h-full w-2/5 -skew-x-12" style={{ background: film.grad[1] }} />
      <div className="relative flex h-full flex-col justify-end p-5">
        <span className="font-sans text-3xl font-semibold leading-[1.1] tracking-tight text-[#fff] [text-shadow:0_2px_0_rgba(0,0,0,0.4)]">{film.title[lang]}</span>
      </div>
    </div>
  )
}

// Share through the phone's own share menu; copies the text where that is not available.
export function ShareIconButton({ title, text }) {
  const { t } = useI18n()
  const [note, setNote] = useState('')
  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ title, text }); return }
      await navigator.clipboard.writeText(text)
      setNote(t('share.copied'))
    } catch (e) {
      if (e && e.name !== 'AbortError') setNote(t('share.failed'))
    }
  }
  return (
    <>
      <button onClick={share} aria-label={t('share.title')} className="flex h-12 w-12 shrink-0 items-center justify-center glass glass-on text-ink active:scale-95"><Icon name="share" /></button>
      {note && <p className="screen-enter w-full basis-full text-sm text-act">{note}</p>}
    </>
  )
}

// Button plus a bottom sheet that offers the two map apps.
export function MapButton({ query }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const q = encodeURIComponent(query)
  const link = 'glass mb-3 flex min-h-[60px] items-center gap-4 px-4 text-lg font-semibold text-ink'
  return (
    <>
      <Button variant="ghost" icon="pin" onClick={() => setOpen(true)}>{t('map.open')}</Button>
      {open && createPortal(
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60" onClick={() => setOpen(false)}>
          <div className="sheet veil w-full max-w-md p-5 pb-8 text-ink" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 text-sm text-soft">{t('map.title')}</div>
            <a className={link} href={'https://www.google.com/maps/search/?api=1&query=' + q} target="_blank" rel="noopener noreferrer"><img src="/maps/google.png" alt="" className="h-9 w-9" />Google Maps</a>
            <a className={link} href={'https://maps.apple.com/?q=' + q} target="_blank" rel="noopener noreferrer"><img src="/maps/apple.jpg" alt="" className="h-9 w-9" style={{ borderRadius: '22%' }} />Apple Maps</a>
            <button onClick={() => setOpen(false)} className="w-full pt-5 font-bold text-soft">{t('close')}</button>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}

// Brand marks drawn in the text colour so they sit on any background with no white box.
export function MonoLogo({ src, label, className = '' }) {
  const mask = `url(${src}) center / contain no-repeat`
  return <span role="img" aria-label={label} className={`block bg-current ${className}`} style={{ WebkitMask: mask, mask }} />
}
