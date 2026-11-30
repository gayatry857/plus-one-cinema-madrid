import { useEffect, useMemo, useState } from 'react'
import QRCode from 'qrcode'
import { FAVOURITES, FILMS, DAYS, CINEMAS, MOODS, TICKET_PRICE, BOOKING_FEE, rankBars, addMinutes } from './data.js'
import { useI18n, makeT } from './i18n.jsx'
import { Avatar, Button, Chip, Headline, Icon, MapButton, Poster, ShareIconButton, Title, Toggle, VerifiedBadge, MonoLogo } from './ui.jsx'
import { ArtGlasses, ArtRow, ArtSeats } from './art.jsx'
import { QUESTIONS } from './onboarding.jsx'
import { ticketImage, calendarFile, download } from './ticketfiles.js'

function useMoney() {
  const { lang } = useI18n()
  return (n) => (lang === 'es' ? n.toFixed(2).replace('.', ',') + ' €' : '€' + n.toFixed(2))
}

/* ---------- seat helpers ---------- */
const ROWS = ['A', 'B', 'C', 'D', 'E', 'F']
const COLS = 10

function isTaken(row, col, seed) {
  const n = (row * 7 + col * 13 + seed * 5) % 11
  return n === 0 || n === 3 || (row === 5 && col % 3 === 1)
}

function seatBlocks(filmId, party) {
  const seed = (Number(filmId.replace(/\D/g, '')) % 11) || 1
  const out = []
  for (let r = 0; r < ROWS.length; r++) {
    for (const [from, to] of [[0, 4], [5, 9]]) {
      for (let s = from; s + party - 1 <= to; s++) {
        let free = true
        for (let k = 0; k < party; k++) if (isTaken(r, s + k, seed)) free = false
        if (free) out.push({ row: r, start: s, party, dist: Math.abs(r - 2.5) + Math.abs(s + (party - 1) / 2 - 4.5) / 2 })
      }
    }
  }
  return out.sort((a, b) => a.dist - b.dist)
}

export function currentSeats(filmId, party, opt) {
  const blocks = seatBlocks(filmId, party)
  if (!blocks.length) return null
  return blocks[opt % blocks.length]
}

export function seatLabel(b) {
  if (!b) return ''
  return Array.from({ length: b.party }, (_, k) => ROWS[b.row] + (b.start + k + 1)).join(', ')
}

function versionLabel(t, sel) {
  return sel.version === 'VOSE' ? t('ver.vose', { lang: t.lang(sel.audio) }) : t.lang(sel.audio)
}

/* ---------- share my plan ---------- */
function planText(t, c) {
  const sel = c.sel
  const cinema = CINEMAS[sel.cinema]
  const lines = [
    t('plan.head'),
    t('plan.film', { v: `${t.l(sel.film.title)} (${versionLabel(t, sel)})` }),
    t('plan.where', { v: `${cinema.name}, ${cinema.address}` }),
    t('plan.when', { v: t.when(sel) }),
    t('plan.seats', { v: seatLabel(c.seats) }),
    t('plan.with', { names: [c.lead, ...c.others].map((o) => `${o.person.name} (${o.person.age})`).join(', ') }),
  ]
  if (c.barId && c.agStatus === 'confirmed') {
    const picked = c.bars.find((b) => b.bar.id === c.barId)
    if (picked) lines.push(t('plan.bar', { bar: picked.bar.name, area: picked.bar.address, t: addMinutes(sel.time, sel.film.runtime + 25) }))
  }
  lines.push(t('plan.by', { name: c.profile.name || t('plan.me') }))
  return lines.join('\n')
}

export function SharePlan({ c }) {
  const { t } = useI18n()
  if (!(c.sel && c.lead && c.seats)) return <p className="border-y border-line py-4 text-sm text-soft">{t('share.none')}</p>
  const text = planText(t, c)
  return (
    <section className="border-y border-line py-4">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex-1">
          <h2 className="font-bold">{t('share.title')}</h2>
          <p className="text-sm text-soft">{t('share.intro')}</p>
        </div>
        <ShareIconButton title={t('plan.head')} text={text} />
      </div>
      <p className="mt-3 whitespace-pre-line text-sm text-soft">{text}</p>
    </section>
  )
}

/* ---------- films ---------- */
const TODAY_LANGS = [...new Set(FILMS.flatMap((f) => f.showings.map((s) => s.audio)))]

export function Films({ c }) {
  const { t } = useI18n()
  const [vose, setVose] = useState(c.profile.voseOnly)
  const [langs, setLangs] = useState(c.profile.languages)
  const toggleLang = (l) => setLangs((cur) => (cur.includes(l) ? cur.filter((x) => x !== l) : [...cur, l]))
  const list = FILMS.filter((f) => f.showings.some((s) => (langs.length === 0 || langs.includes(s.audio)) && (!vose || s.version === 'VOSE')))
  const open = (film) => { c.setPickFilm(film); c.go('showtimes') }
  return (
    <div>
      <Title sub={t('films.sub')}>{t('films.title')}</Title>
      <h2 className="mb-2 text-sm font-bold">{t('films.lang')}</h2>
      <div className="mb-6 flex flex-wrap gap-2">
        <Chip active={langs.length === 0} onClick={() => setLangs([])}>{t('films.any')}</Chip>
        {TODAY_LANGS.map((l) => <Chip key={l} active={langs.includes(l)} onClick={() => toggleLang(l)}>{t.lang(l)}</Chip>)}
      </div>
      <div className="mb-6"><Chip active={vose} onClick={() => setVose(!vose)}>{t('films.vose')}</Chip></div>
      {list.length === 0 && (
        <div className="space-y-3">
          <p className="text-soft">{t('films.empty')}</p>
          <Button variant="ghost" onClick={() => { setLangs([]); setVose(false) }}>{t('films.emptyBtn')}</Button>
        </div>
      )}
      <div className="mb-6 grid grid-cols-2 items-start gap-x-4 gap-y-7 lg:grid-cols-5 lg:gap-x-6">
        {list.map((f) => {
          const tags = [...new Set(f.showings.map((s) => t.lang(s.audio) + (s.version === 'VOSE' ? ' (' + t('films.vo') + ')' : '')))]
          return (
            <button key={f.id} onClick={() => open(f)} className="block w-full text-left transition active:scale-[0.97]">
              <img src={f.poster} alt="" loading="lazy" className="art aspect-[7/10] w-full object-cover" />
              <span className="mt-2 block text-base font-semibold leading-tight">{t.l(f.title)}</span>
              <span className="mt-1 block text-xs text-soft">{f.genreLabel ? t.l(f.genreLabel) : t.genre(f.genre)}, {Math.floor(f.runtime / 60)}h {f.runtime % 60}m</span>
              <span className="block text-xs text-soft">{tags.join(', ')}</span>
            </button>
          )
        })}
      </div>
      <p className="text-center text-xs text-soft">{t('films.foot')}</p>
    </div>
  )
}

export function Showtimes({ c }) {
  const { t } = useI18n()
  const film = c.pickFilm
  const [dayIdx, setDayIdx] = useState(0)
  const date = DAYS[dayIdx]
  const today = film.showings.filter((s) => s.date === date)
  const choose = (s, time) => {
    c.setSel({ film, cinema: s.cinema, time, date, audio: s.audio, version: s.version })
    c.setLeadId(null); c.setDeckIdx(0); c.setSeatOpt(0); c.setMood(null); c.setBarId(null); c.setAgStatus(null)
    c.go('matching')
  }
  return (
    <div className="lg:grid lg:grid-cols-[18rem_1fr] lg:items-start lg:gap-14">
      <div className="mb-6 text-center lg:sticky lg:top-24">
        <img src={film.poster} alt="" className="art mx-auto aspect-[7/10] w-44 object-cover lg:w-full" />
        <h2 className="mt-3 text-2xl font-semibold leading-tight">{t.l(film.title)}</h2>
        <p className="mt-1 text-sm text-soft">{film.genreLabel ? t.l(film.genreLabel) : t.genre(film.genre)}, {Math.floor(film.runtime / 60)}h {film.runtime % 60}m</p>
        <p className="mt-2 text-sm text-ink/80">{t.l(film.blurb)}</p>
      </div>
      <div className="min-w-0">
      <Title sub={t('st.pick')}>{t('st.title')}</Title>
      <div className="-mx-5 mb-2 flex gap-2 overflow-x-auto px-5 pb-3">
        {DAYS.map((d, i) => (
          <button key={d} onClick={() => setDayIdx(i)} aria-pressed={i === dayIdx} className={`glass flex min-h-[64px] min-w-[52px] shrink-0 flex-col items-center justify-center text-xs ${i === dayIdx ? 'glass-on' : ''}`}>
            {t.weekday(d)}
            <b className="text-xl">{t.dayNum(d)}</b>
          </button>
        ))}
      </div>
      {today.length === 0 && <p className="py-6 text-center text-soft">{t('st.none')}</p>}
      {today.map((s) => (
        <section key={s.cinema + s.version} className="border-b border-line py-5">
          <h2 className="font-bold">{CINEMAS[s.cinema].name}</h2>
          <div className="mb-3 text-sm text-soft">{CINEMAS[s.cinema].address}. {t.lang(s.audio)}{s.version === 'VOSE' ? ', ' + t('films.vo') : ''}</div>
          <div className="flex flex-wrap gap-3">
            {s.times.map((tm) => <button key={tm} onClick={() => choose(s, tm)} className="glass min-h-[48px] px-4 text-xl font-semibold tabular-nums transition active:scale-95">{tm}</button>)}
          </div>
        </section>
      ))}
      {today.length > 0 && (
        <button
          onClick={() => { const s = today[today.length - 1]; choose(s, s.times[s.times.length - 1]) }}
          className="mt-3 w-full py-3 text-sm font-semibold text-act underline underline-offset-4"
        >
          {t('films.pickTime')}
        </button>
      )}
      </div>
    </div>
  )
}

/* ---------- matching ---------- */
export function Matching({ c }) {
  const { t } = useI18n()
  const [i, setI] = useState(0)
  useEffect(() => {
    const a = setInterval(() => setI((n) => Math.min(n + 1, 3)), 900)
    const b = setTimeout(() => c.go('match', true), 3800)
    return () => { clearInterval(a); clearTimeout(b) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="flex min-h-[72vh] flex-col items-center justify-center text-center">
      <img src="/logo.svg" alt="Plus One Cinema" className="beat mb-10 h-40 w-40" />
      <h1 className="text-4xl"><Headline>{t('mt.title')}</Headline></h1>
      <p key={i} className="screen-enter mt-4 text-ink/80">{t('mt.' + (i + 1))}</p>
      <div className="mt-8 h-1 w-48 bg-line"><div className="load h-full bg-yellow" /></div>
      <p className="mt-6 text-sm text-soft">{t('mt.for', { film: t.l(c.sel.film.title), time: t.when(c.sel) })}</p>
    </div>
  )
}

function answerLabel(t, k, v) {
  const q = QUESTIONS.find((x) => x.key === k)
  return t('ans.' + k, { v: q.label(t, v) })
}

function useListNames() {
  const { lang } = useI18n()
  const fmt = new Intl.ListFormat(lang === 'es' ? 'es' : 'en', { style: 'long', type: 'conjunction' })
  return (arr) => fmt.format(arr)
}

export function Match({ c }) {
  const { t } = useI18n()
  const list = useListNames()
  const { shown, others, matches } = c
  if (!shown) {
    return (
      <div>
        <ArtRow className="-mx-5 mb-6 w-[calc(100%+2.5rem)] max-w-none" />
        <Title sub={t('swipe.none')}>{t('mc.title')}</Title>
        <div className="space-y-3">
          <Button onClick={() => c.go('profile')}>{t('swipe.widen')}</Button>
          <Button variant="ghost" onClick={() => c.go('films')}>{t('swipe.otherFilm')}</Button>
        </div>
      </div>
    )
  }
  const p = shown.person
  const isBuddy = c.buddyId === p.id
  const other = () => {
    if (!isBuddy) c.setDeckIdx(c.deckIdx + 1)
    c.setBuddyId(null)
  }
  return (
    <div>
      <div key={p.id} className="screen-enter">
        <div className="-mx-5 -mt-6 flex items-end justify-between px-5 pt-8 text-[#fff]" style={{ background: p.color }}>
          <div className="pb-5">
            <h1 className="font-display text-5xl leading-none">{p.name}, {p.age}</h1>
            <div className="mt-4 text-xl font-semibold tracking-wide text-[#F8CD4B]">{t('mc.pct', { n: shown.score })}</div>
          </div>
          <span aria-hidden="true" className="-mb-3 font-display text-[130px] leading-none text-[#fff]/25">{p.name.slice(0, 1)}</span>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <VerifiedBadge />
          <span className="text-sm text-soft">{t('swipe.watches', { l: p.langs.map((l) => t.lang(l)).join(', ') })}</span>
        </div>
        {isBuddy && <div className="mt-2 text-sm font-bold text-act">{t('mc.buddy')}</div>}
        <h2 className="mt-6 font-bold">{t('mc.shared')}</h2>
        {shown.shared.length
          ? shown.shared.map((k) => <div key={k} className="flex items-center gap-3 border-b border-line py-3"><span className="text-act"><Icon name="check" size={18} /></span>{answerLabel(t, k, p[k])}</div>)
          : <p className="mt-2 text-ink/80">{t('mc.noShared')}</p>}
        {others.length > 0 && (
          <div className="mt-6 flex items-center gap-3">
            <div className="flex">{others.map((o) => <Avatar key={o.person.id} name={o.person.name} color={o.person.color} size={44} />)}</div>
            <span className="text-sm text-ink/80">{t('mc.group', { n: 2 + others.length, names: list(others.map((o) => `${o.person.name}, ${o.person.age}`)) })}</span>
          </div>
        )}
      </div>
      <div className="mt-8 space-y-3">
        <Button onClick={() => { c.setLeadId(p.id); c.go('seats') }}>{t('mc.go')}</Button>
        <Button variant="ghost" onClick={other}>{t('mc.other')}</Button>
      </div>
      <p className="mt-4 text-center text-xs text-soft">{t('mc.count', { n: matches.length })}</p>
    </div>
  )
}

/* ---------- seats and payment ---------- */
function SeatShape({ state, n }) {
  const fill = state === 'mine' ? '#F8CD4B' : state === 'taken' ? '#948a8d' : 'none'
  const stroke = state === 'free' ? '#948a8d' : 'none'
  return (
    <svg viewBox="0 0 24 26" className="h-8 w-7">
      <path d="M4 15V7Q4 2 9 2h6q5 0 5 5v8Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
      <path d="M1 17h22v7H1Z" fill={fill} stroke={stroke} strokeWidth="1.5" />
      {n && <text x="12" y="13" textAnchor="middle" fontSize="9" fontWeight="700" fill="#2B0A12">{n}</text>}
    </svg>
  )
}

export function Seats({ c }) {
  const { t } = useI18n()
  const block = c.seats
  const seed = (Number(c.sel.film.id.replace(/\D/g, '')) % 11) || 1
  const cinema = CINEMAS[c.sel.cinema]
  return (
    <div>
      <Title sub={`${t.l(c.sel.film.title)}, ${cinema.name}, ${t.when(c.sel)}`}>{t('seats.title')}</Title>
      <svg viewBox="0 0 300 36" className="w-full" aria-hidden="true"><path d="M10 4H290L262 30H38Z" fill="#F8CD4B" /></svg>
      <p className="mb-5 text-center text-sm text-soft">{t('seats.screen')}</p>
      <div className="space-y-1">
        {ROWS.map((r, ri) => (
          <div key={r} className="flex items-center justify-center gap-0.5">
            <span className="w-4 text-xs text-soft">{r}</span>
            {Array.from({ length: COLS }, (_, ci) => {
              const mine = block && block.row === ri && ci >= block.start && ci < block.start + block.party
              return (
                <span key={ci} className={ci === 4 ? 'mr-3' : ''}>
                  <SeatShape state={mine ? 'mine' : isTaken(ri, ci, seed) ? 'taken' : 'free'} n={mine ? ci + 1 : null} />
                </span>
              )
            })}
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-center gap-5 text-xs text-soft">
        <span className="flex items-center gap-1.5"><i className="h-3 w-3 bg-yellow" />{t('seats.yours')}</span>
        <span className="flex items-center gap-1.5"><i className="h-3 w-3 border-2 border-[#948a8d]" />{t('seats.free')}</span>
        <span className="flex items-center gap-1.5"><i className="h-3 w-3 bg-[#948a8d]" />{t('seats.taken')}</span>
      </div>
      <p className="my-6 text-center font-bold">{block ? t('seats.label', { s: seatLabel(block) }) : t('seats.none')}</p>
      <div className="space-y-3">
        <Button disabled={!block} onClick={() => c.go('pay')}>{t('seats.pay')}</Button>
        <Button variant="ghost" onClick={() => c.setSeatOpt(c.seatOpt + 1)}>{t('seats.other')}</Button>
      </div>
    </div>
  )
}

const METHODS = [
  { id: 'card', k: 'pay.card', sub: 'pay.cardSub', mono: '/pay/visa.png' },
  { id: 'apple', k: 'pay.apple', sub: 'pay.appleSub', mono: '/pay/apple-glyph.svg' },
  { id: 'bizum', k: 'pay.bizum', sub: 'pay.bizumSub', logo: '/pay/bizum.svg' },
]

function priceLines(c) {
  const feeEach = c.popcorn ? 0 : BOOKING_FEE
  const tickets = TICKET_PRICE * c.party
  const feeFull = BOOKING_FEE * c.party
  const fee = feeEach * c.party
  return { tickets, feeFull, fee, total: tickets + fee }
}

function PriceRows({ c, eur }) {
  const { t } = useI18n()
  const p = priceLines(c)
  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between gap-3 text-soft"><span>{t('pay.tickets', { n: c.party, p: eur(TICKET_PRICE) })}</span><span>{eur(p.tickets)}</span></div>
      <div className={`flex justify-between gap-3 ${c.popcorn ? 'text-soft line-through' : 'text-soft'}`}><span>{t('pay.fee', { n: c.party, p: eur(BOOKING_FEE) })}</span><span>{eur(p.feeFull)}</span></div>
      {c.popcorn && <div className="flex justify-between gap-3 font-semibold text-act"><span>{t('pay.free')}</span><span>{eur(0)}</span></div>}
      <div className="flex items-end justify-between border-t border-line pt-3 font-bold"><span>{t('pay.total')}</span><span className="font-sans font-semibold tracking-tight text-2xl text-act">{eur(p.total)}</span></div>
    </div>
  )
}

export function Pay({ c }) {
  const { t } = useI18n()
  const eur = useMoney()
  const [method, setMethod] = useState('card')
  const [phase, setPhase] = useState('choose')
  const total = priceLines(c).total
  const pay = () => {
    setPhase('processing')
    setTimeout(() => setPhase('done'), 2000)
    setTimeout(() => {
      c.setPayMethod(method)
      c.addTicket({ sel: c.sel, seats: seatLabel(c.seats), people: [c.lead, ...c.others].map((o) => o.person.name) })
      c.go('confirm', true)
    }, 3200)
  }
  if (phase !== 'choose') {
    return (
      <div className="flex min-h-[60vh] flex-col justify-center">
        {phase === 'processing' ? (
          <><h1 className="text-4xl"><Headline>{t('pay.processing')}</Headline></h1><div className="mt-8 h-2 bg-line"><div className="load h-full bg-yellow" style={{ animationDuration: '2s' }} /></div></>
        ) : (
          <div className="screen-enter"><ArtSeats /><h1 className="mt-6 text-4xl"><Headline>{t('pay.received', { amt: eur(total) })}</Headline></h1></div>
        )}
      </div>
    )
  }
  return (
    <div>
      <Title sub={t('pay.sub')}>{t('pay.title')}</Title>
      <div className="mb-6 border-y border-line py-4">
        <div className="font-sans font-semibold tracking-tight text-2xl">{t.l(c.sel.film.title)}</div>
        <div className="mb-3 text-sm text-soft">{CINEMAS[c.sel.cinema].name}, {t.when(c.sel)}, {t('conf.seats', { s: seatLabel(c.seats) })}</div>
        <PriceRows c={c} eur={eur} />
        <div className="mt-2 text-xs text-soft">{t('pay.direct')}</div>
      </div>
      <div className="mb-6">
        {METHODS.map((m) => (
          <button key={m.id} onClick={() => setMethod(m.id)} aria-pressed={method === m.id} className={`glass mb-2 flex min-h-[72px] w-full items-center gap-3 px-4 text-left ${method === m.id ? 'glass-on' : ''}`}>
            <span className="flex-1"><span className="block text-lg font-bold">{t(m.k)}</span><span className="block text-sm opacity-70">{t(m.sub)}</span></span>
            {m.mono && <MonoLogo src={m.mono} label={t(m.k)} className="h-7 w-16 shrink-0" />}
            {m.logo && <img src={m.logo} alt={t(m.k)} className="h-7 w-16 shrink-0 object-contain" />}
            <span className={`w-5 shrink-0 ${method === m.id ? '' : 'invisible'}`}><Icon name="check" size={20} /></span>
          </button>
        ))}
      </div>
      <Button onClick={pay}>{t('pay.btn', { amt: eur(total) })}</Button>
    </div>
  )
}

export function Confirm({ c }) {
  const { t } = useI18n()
  const eur = useMoney()
  const list = useListNames()
  const cinema = CINEMAS[c.sel.cinema]
  const total = priceLines(c).total
  const method = METHODS.find((m) => m.id === c.payMethod) || METHODS[0]
  const people = [c.lead, ...c.others]
  return (
    <div>
      <Title sub={t('conf.sub', { amt: eur(total), method: t(method.k) })}>{t('conf.title')}</Title>
      <div className="space-y-4 border-t border-line py-4">
        <div>
          <div className="font-sans font-semibold tracking-tight text-2xl text-act">{t.l(c.sel.film.title)}</div>
          <div className="text-ink/80">{cinema.name}, {cinema.address}</div>
          <div className="text-ink/80">{t('conf.when', { time: t.when(c.sel), version: versionLabel(t, c.sel) })}</div>
        </div>
        <MapButton query={`${cinema.name}, ${cinema.address}, Madrid`} />
        <div className="flex items-center gap-3 pt-2">
          <div className="flex">{people.map((o) => <Avatar key={o.person.id} name={o.person.name} color={o.person.color} size={44} />)}</div>
          <div className="text-sm">{t('conf.withGroup', { names: list(people.map((o) => `${o.person.name}, ${o.person.age}`)) })}<br /><span className="text-soft">{t('conf.seats', { s: seatLabel(c.seats) })}</span></div>
        </div>
        <Button variant="ghost" icon="chat" onClick={() => c.go('chat')}>{t('chat.btn', { name: c.lead.person.name })}</Button>
      </div>
      <SharePlan c={c} />
      <div className="py-4"><PriceRows c={c} eur={eur} /></div>
      <Button onClick={() => c.go('checkin')}>{t('conf.ticket')}</Button>
    </div>
  )
}

/* ---------- chat ---------- */
export function Chat({ c }) {
  const { t } = useI18n()
  const [text, setText] = useState('')
  const person = c.lead.person
  const messages = c.chats[person.id] || []
  const both = (make) => ({ en: make(makeT('en'), 'en'), es: make(makeT('es'), 'es') })
  const ideas = [
    { ask: t('ice.1', { film: t.l(c.sel.film.title) }), reply: both((tt) => tt('ice.r1')) },
    { ask: t('ice.2'), reply: both((tt) => tt('ice.r2', { film: tt.fav(person.film, FAVOURITES) })) },
    { ask: t('ice.3'), reply: both((tt) => tt('ice.r3.' + person.popcorn)) },
    { ask: t('ice.4'), reply: both((tt) => tt('ice.r4')) },
  ].filter((idea) => !messages.some((m) => m.me && m.text === idea.ask))
  const send = (msg, reply) => {
    const body = msg.trim()
    if (!body) return
    c.sendMessage(person.id, body, reply)
    setText('')
  }
  return (
    <div className="flex min-h-[calc(100dvh-120px)] flex-col">
      <div className="mb-4 flex items-center gap-3 border-b border-line pb-4">
        <Avatar name={person.name} color={person.color} size={52} />
        <div><div className="font-sans font-semibold tracking-tight text-2xl">{person.name}</div><VerifiedBadge /></div>
      </div>
      <div className="flex-1 space-y-2">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.me ? 'justify-end' : 'justify-start'}`}>
            <p className={`screen-enter max-w-[80%] px-4 py-3 ${m.me ? 'glass glass-on' : 'glass'}`}>{m.l ? t.l(m.l) : m.key ? t(m.key) : m.text}</p>
          </div>
        ))}
      </div>
      <div className="veil sticky bottom-0 -mx-5 px-5 py-3">
      {ideas.length > 0 && (
        <div className="mb-3">
          <p className="mb-2 text-sm text-soft">{t('ice.title')}</p>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
            {ideas.map((idea) => (
              <button key={idea.ask} type="button" onClick={() => send(idea.ask, idea.reply)} className="glass w-56 shrink-0 p-3 text-left text-sm font-semibold">{idea.ask}</button>
            ))}
          </div>
        </div>
      )}
      <form className="flex gap-3" onSubmit={(e) => { e.preventDefault(); send(text) }}>
        <input value={text} onChange={(e) => setText(e.target.value.slice(0, 200))} placeholder={t('chat.ph')} aria-label={t('chat.ph')} className="field flex-1" />
        <button type="submit" className="glass-act px-5 font-bold">{t('chat.send')}</button>
      </form>
      </div>
    </div>
  )
}

/* ---------- ticket and check-in ---------- */
export function Ticket({ ticket }) {
  const { t } = useI18n()
  const [qr, setQr] = useState('')
  const [picture, setPicture] = useState(null)
  const [note, setNote] = useState('')
  const { sel, seats } = ticket
  const cinema = CINEMAS[sel.cinema]
  // the picture is made in advance so the share menu can open straight from the tap
  useEffect(() => {
    if (!qr) return
    let on = true
    ticketImage({ title: t.l(sel.film.title), when: t.when(sel), cinema: cinema.name, address: cinema.address, seats, labels: { seats: t('ci.seats'), door: t('ci.sub') }, qr })
      .then((f) => { if (on) setPicture(f) }).catch(() => {})
    return () => { on = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qr, sel, seats, t('ci.seats')])
  const savePhoto = async () => {
    try {
      if (navigator.canShare?.({ files: [picture] })) { await navigator.share({ files: [picture] }); return }
      download(picture)
      setNote(t('save.downloaded'))
    } catch (e) {
      if (e && e.name !== 'AbortError') { download(picture); setNote(t('save.downloaded')) }
    }
  }
  const addToCalendar = () => {
    download(calendarFile({
      title: `${t.l(sel.film.title)} (Plus One Cinema)`, date: sel.date, time: sel.time, minutes: sel.film.runtime,
      place: `${cinema.name}, ${cinema.address}, Madrid`, notes: t('conf.seats', { s: seats }),
    }))
    setNote(t('save.calendarNote'))
  }
  useEffect(() => {
    QRCode.toDataURL('PLUSONE-' + sel.film.id + '-' + seats.replace(/, /g, '-'), { margin: 1, width: 360, color: { dark: '#2B0A12', light: '#ffffff' } })
      .then(setQr).catch(() => {})
  }, [sel, seats])
  return (
    <div>
      <div className="art overflow-hidden border border-line bg-[#fff] text-night">
        <Poster film={sel.film} className="h-28" />
        <div className="flex items-start justify-between gap-3 px-5 py-4">
          <div><div className="text-xs text-night/60">{t('ci.time')}</div><b>{t.when(sel)}</b><div className="text-sm text-night/70">{cinema.name}</div></div>
          <div className="text-right"><div className="text-xs text-night/60">{t('ci.seats')}</div><b className="font-sans font-semibold tracking-tight text-2xl">{seats}</b></div>
        </div>
        <div className="relative flex justify-center border-t-2 border-dashed border-night/30 p-5">
          <span className="absolute -left-2 -top-2 h-4 w-4 rotate-45 bg-bg" />
          <span className="absolute -right-2 -top-2 h-4 w-4 rotate-45 bg-bg" />
          {qr ? <img src={qr} alt="QR" className="h-48 w-48" /> : <div className="h-48 w-48" />}
        </div>
      </div>
      <div className="mt-3 space-y-3">
        <Button variant="ghost" icon="camera" disabled={!picture} onClick={savePhoto}>{t('save.photo')}</Button>
        <Button variant="ghost" icon="calendar" onClick={addToCalendar}>{t('save.calendar')}</Button>
        {note && <p className="screen-enter text-sm text-act">{note}</p>}
      </div>
    </div>
  )
}

export function Checkin({ c }) {
  const { t } = useI18n()
  const [state, setState] = useState('idle')
  const ticket = useMemo(() => ({ sel: c.sel, seats: seatLabel(c.seats) }), [c.sel, c.seats])
  useEffect(() => {
    if (state !== 'waiting') return
    const id = setTimeout(() => setState('both'), 1800)
    return () => clearTimeout(id)
  }, [state])
  const row = 'flex items-center justify-between border-b border-line py-3'
  return (
    <div>
      <Title sub={t('ci.sub')}>{t('ci.title')}</Title>
      <Ticket ticket={ticket} />
      <button onClick={() => c.go('tickets')} className="mt-3 w-full text-left text-sm text-ink/80 underline underline-offset-4">{t('wallet.find')}</button>
      <div className="my-6">
        <div className={row}><span>{t('ci.you')}</span><span className={state === 'idle' ? 'text-soft' : 'font-bold text-act'}>{state === 'idle' ? t('ci.not') : '✓ ' + t('ci.in')}</span></div>
        <div className={row}><span>{c.lead.person.name}</span><span className={state === 'both' ? 'font-bold text-act' : 'text-soft'}>{state === 'both' ? '✓ ' + t('ci.in') : state === 'waiting' ? t('ci.arriving') : t('ci.yet')}</span></div>
        {state === 'both' && <p className="screen-enter pt-5 text-center text-lg font-semibold">{t('ci.lights')}<span className="block text-sm font-medium text-soft">{t('ci.later')}</span></p>}
      </div>
      {state === 'idle' && <Button onClick={() => setState('waiting')}>{t('ci.btn')}</Button>}
      {state === 'waiting' && <Button disabled>{t('ci.wait')}</Button>}
      {state === 'both' && <Button onClick={() => c.go('mood')}>{t('ci.over')}</Button>}
    </div>
  )
}

/* ---------- afterglow ---------- */
export function Mood({ c }) {
  const { t } = useI18n()
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    if (!c.mood) { setRevealed(false); return }
    const id = setTimeout(() => setRevealed(true), 1300)
    return () => clearTimeout(id)
  }, [c.mood])
  const theirs = c.lead.person.mood
  return (
    <div>
      <Title sub={t('mood.sub')}>{t('mood.title')}</Title>
      <div className="flex flex-wrap gap-2">
        {MOODS.map((m) => (
          <button key={m} onClick={() => c.setMood(m)} aria-pressed={c.mood === m} className={`glass min-h-[48px] px-4 text-base font-semibold ${c.mood === m ? 'glass-on' : ''}`}>{t.mood(m)}</button>
        ))}
      </div>
      {c.mood && (
        <div className="screen-enter mt-5 flex items-center gap-3">
          <Avatar name={c.lead.person.name} color={c.lead.person.color} size={44} />
          <div>{revealed ? <>{t('mood.feels', { name: c.lead.person.name, mood: '' })}<b className="text-act">{t.mood(theirs).toLowerCase()}</b></> : <>{c.lead.person.name} <span className="text-soft">{t('mood.choosing')}</span></>}</div>
        </div>
      )}
      <div className="mt-6"><Button disabled={!revealed} onClick={() => c.go('bar')}>{t('mood.show')}</Button></div>
    </div>
  )
}

function whyFits(t, c) {
  const theirs = c.lead.person.mood
  const feel = c.mood === theirs
    ? t('why.same', { mood: t.mood(c.mood).toLowerCase() })
    : t('why.diff', { mine: t.mood(c.mood).toLowerCase(), name: c.lead.person.name, theirs: t.mood(theirs).toLowerCase() })
  return `${feel} ${t('why.tail', { genre: t.genre(c.sel.film.genre).toLowerCase() })}`
}

export function Bar({ c }) {
  const { t } = useI18n()
  return (
    <div>
      <Title sub={t('bars.sub', { cinema: CINEMAS[c.sel.cinema].name })}>{t('bars.title')}</Title>
      <div className="space-y-3">
        {c.bars.map(({ bar }, i) => (
          <button key={bar.id} onClick={() => { c.setBarId(bar.id); c.go('barDetail') }} className="glass block w-full px-4 py-4 text-left active:scale-[0.98]">
            <div className="text-xl font-semibold tracking-tight">{bar.name}</div>
            <div className="text-sm text-soft">{t.l(bar.kind)}, {bar.address}</div>
            {i === 0 && <div className="mt-1 text-sm font-bold text-act">{t('bars.best')}</div>}
          </button>
        ))}
      </div>
    </div>
  )
}

function Voucher({ bar, c }) {
  const { t } = useI18n()
  return (
    <div className="bg-yellow p-4 text-center text-night">
      <div className="text-sm font-bold">{t('bd.voucher')}</div>
      <div className="my-1 border-y-2 border-dashed border-night/40 py-2 font-sans font-semibold tracking-tight text-2xl">PLUS1-{bar.id.toUpperCase()}-2DRK</div>
      <div className="text-sm">{t('bd.drink', { drink: t('drink.' + c.profile.answers.drink).toLowerCase() })}</div>
      <div className="mt-1 text-xs text-night/70">{t('bd.preview')}</div>
    </div>
  )
}

export function BarDetail({ c }) {
  const { t } = useI18n()
  const picked = c.bars.find((b) => b.bar.id === c.barId) || c.bars[0]
  const { bar } = picked
  const table = addMinutes(c.sel.time, c.sel.film.runtime + 25)
  return (
    <div>
      <div className="-mx-5 -mt-6 bg-blue px-5 pb-5 pt-6 text-[#fff]">
        <div className="mx-auto w-56"><ArtGlasses /></div>
        <h1 className="mt-3 font-display text-5xl leading-none">{bar.name}</h1>
        <div className="mt-2 text-[#fff]/80">{bar.address}</div>
      </div>
      <div className="space-y-5 py-5">
        <MapButton query={`${bar.name}, ${bar.address}, Madrid`} />
        <div>
          <h2 className="mb-1 font-bold">{t('bd.why')}</h2>
          <p className="text-ink/80">{whyFits(t, c)}</p>
        </div>
        <div className="font-bold text-act">{t('bd.table', { t: table })}</div>
        <Voucher bar={bar} c={c} />
      </div>
      <div className="space-y-3">
        <Button onClick={() => { c.setAgStatus('confirmed'); c.go('afterglow') }}>{t('bd.confirm')}</Button>
        <Button variant="ghost" onClick={() => c.back()}>{t('bd.back')}</Button>
      </div>
    </div>
  )
}

export function Afterglow({ c }) {
  const { t } = useI18n()
  const [asking, setAsking] = useState(false)
  const picked = c.bars.find((b) => b.bar.id === c.barId) || c.bars[0]
  const { bar } = picked
  const table = addMinutes(c.sel.time, c.sel.film.runtime + 25)
  if (c.agStatus === 'cancelled') {
    return (
      <div className="pt-10">
        <Title sub={t('ag.cancelledSub', { bar: bar.name, name: c.lead.person.name })}>{t('ag.cancelled')}</Title>
        <div className="space-y-3">
          <Button onClick={() => { c.setAgStatus(null); c.go('bar', true) }}>{t('ag.another')}</Button>
          <Button variant="ghost" onClick={() => c.restart()}>{t('restart')}</Button>
        </div>
      </div>
    )
  }
  if (c.agStatus === 'here') {
    return (
      <div>
        <div className="mx-auto mb-4 w-60"><ArtGlasses /></div>
        <Title sub={t('ag.hereSub', { bar: bar.name })}>{t('ag.hereTitle')}</Title>
        <div className="mb-5"><Voucher bar={bar} c={c} /></div>
        <Button onClick={() => c.go('after')}>{t('ag.end')}</Button>
      </div>
    )
  }
  return (
    <div>
      <Title sub={t('ag.sub', { name: c.lead.person.name })}>{t('ag.title')}</Title>
      <div className="space-y-4 border-t border-line py-4">
        <div><div className="font-sans font-semibold tracking-tight text-2xl text-act">{bar.name}</div><div className="text-sm text-soft">{t.l(bar.kind)}, {bar.address}</div></div>
        <div className="font-bold">{t('bd.table', { t: table })}</div>
        <MapButton query={`${bar.name}, ${bar.address}, Madrid`} />
        <Voucher bar={bar} c={c} />
      </div>
      <SharePlan c={c} />
      <div className="mt-5 space-y-3">
        <Button icon="pin" onClick={() => c.setAgStatus('here')}>{t('ag.here')}</Button>
        <p className="text-center text-xs text-soft">{t('ag.partner', { bar: bar.name })}</p>
        {asking ? (
          <div className="border-t border-line pt-4">
            <p className="mb-3">{t('ag.ask', { bar: bar.name })}</p>
            <div className="space-y-2">
              <Button variant="dark" onClick={() => { c.setAgStatus('cancelled'); setAsking(false) }}>{t('ag.yes')}</Button>
              <Button variant="ghost" onClick={() => setAsking(false)}>{t('ag.no')}</Button>
            </div>
          </div>
        ) : (
          <Button variant="danger" onClick={() => setAsking(true)}>{t('ag.cancel')}</Button>
        )}
      </div>
    </div>
  )
}

export function After({ c }) {
  const { t } = useI18n()
  const [nps, setNps] = useState(null)
  const [safe, setSafe] = useState(null)
  const [sent, setSent] = useState(false)
  const name = c.lead.person.name
  const saved = c.buddies.includes(c.lead.person.id)
  if (sent) {
    return (
      <div>
        <ArtRow className="-mx-5 mb-6 w-[calc(100%+2.5rem)] max-w-none" />
        <Title sub={t('af.thanksSub')}>{t('af.thanks')}</Title>
        <div className="space-y-3">
          {saved && <Button onClick={() => { c.setBuddyId(c.lead.person.id); c.go('films', true) }}>{t('af.again', { name })}</Button>}
          <Button variant="ghost" onClick={() => c.restart()}>{t('restart')}</Button>
        </div>
      </div>
    )
  }
  return (
    <div>
      <Title>{t('af.title')}</Title>
      <section className="border-b border-line pb-5">
        <h2 className="mb-3 font-bold">{t('af.nps')}</h2>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 11 }, (_, n) => (
            <button key={n} onClick={() => setNps(n)} className={`glass min-h-[48px] text-base font-bold ${nps === n ? 'glass-on' : ''}`}>{n}</button>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-soft"><span>{t('af.nps0')}</span><span>{t('af.nps10')}</span></div>
      </section>
      <section className="border-b border-line py-5">
        <h2 className="mb-3 font-bold">{t('af.safe')}</h2>
        <div className="flex flex-wrap gap-2">
          {[['yes', 'af.safeYes'], ['mostly', 'af.safeMostly'], ['no', 'af.safeNo']].map(([k, l]) => <Chip key={k} active={safe === k} onClick={() => setSafe(k)}>{t(l)}</Chip>)}
        </div>
        {safe === 'no' && (
          <div className="mt-3 space-y-3">
            <p className="text-sm">{t('af.safeNoMsg')}</p>
            <Button variant="ghost" icon="shield" onClick={() => c.go('safety')}>{t('menu.safety')}</Button>
          </div>
        )}
      </section>
      <div className="mb-5 border-b border-line py-5">
        <Toggle on={saved} onChange={() => c.toggleBuddy(c.lead.person.id)} label={t('af.buddy', { name })} sub={saved ? t('af.buddySaved', { name }) : t('af.buddySub')} />
      </div>
      <Button disabled={nps === null || !safe} onClick={() => setSent(true)}>{t('af.submit')}</Button>
    </div>
  )
}

export function useBars(sel, mood, lead) {
  return useMemo(() => {
    if (!sel || !mood || !lead) return []
    return rankBars(sel.film, CINEMAS[sel.cinema].area, mood, lead.person.mood)
  }, [sel, mood, lead])
}
