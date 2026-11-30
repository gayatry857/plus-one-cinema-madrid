import { useEffect, useMemo, useState } from 'react'
import { PEOPLE, itemFor, rankMatches } from './data.js'
import { LangContext, makeT } from './i18n.jsx'
import { Icon, LangSwitch, LangToggle, Logo } from './ui.jsx'
import { Opening } from './opening.jsx'
import { Backdrop } from './backdrop.jsx'
import { Intro, SignUp, Verify, Questions, Prefs, Profile } from './onboarding.jsx'
import { Films, Showtimes, Matching, Match, Seats, Pay, Confirm, Chat, Checkin, Mood, Bar, BarDetail, Afterglow, After, currentSeats, useBars } from './flow.jsx'
import { Safety, Premium, Support, Tickets } from './info.jsx'

// Starting profile. The name is left empty on purpose.
const DEFAULT_PROFILE = {
  name: '', age: 23, gender: 'woman', ageMin: 22, ageMax: 30,
  answers: { film: 'Amélie', genre: 'Drama', popcorn: 'salty', talk: 'silent', drink: 'vermut' },
  languages: [], mode: 'one', womenOnly: false, interestedIn: 'everyone', voseOnly: false, verified: false,
}

const SCREENS = {
  splash: Opening, intro: Intro, signup: SignUp, verify: Verify, questions: Questions, prefs: Prefs, profile: Profile,
  films: Films, showtimes: Showtimes, matching: Matching, match: Match, seats: Seats, pay: Pay, confirm: Confirm, chat: Chat,
  checkin: Checkin, mood: Mood, bar: Bar, barDetail: BarDetail, afterglow: Afterglow, after: After,
  safety: Safety, premium: Premium, support: Support, tickets: Tickets,
}
// On a laptop these screens use the full width; the rest stay in a centred reading column.
const WIDE = ['intro', 'films', 'showtimes']
const NEEDS_SEL = ['matching', 'match', 'seats', 'pay', 'confirm', 'chat', 'checkin', 'mood', 'bar', 'barDetail', 'afterglow', 'after']
const NEEDS_LEAD = ['seats', 'pay', 'confirm', 'chat', 'checkin', 'mood', 'bar', 'barDetail', 'afterglow', 'after']
const NEEDS_MOOD = ['bar', 'barDetail', 'afterglow', 'after']

function initialTheme() {
  try {
    const saved = localStorage.getItem('plusone.theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* storage unavailable */ }
  return 'auto'
}

function initialLang() {
  try {
    const saved = localStorage.getItem('plusone.lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch { /* storage unavailable */ }
  return (navigator.language || 'en').toLowerCase().startsWith('es') ? 'es' : 'en'
}

export default function App() {
  const [lang, setLangState] = useState(initialLang)
  const setLang = (l) => {
    setLangState(l)
    try { localStorage.setItem('plusone.lang', l) } catch { /* ignore */ }
  }
  const t = useMemo(() => makeT(lang), [lang])
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  // Light or dark follows the phone unless it is chosen in the menu.
  const [theme, setThemeState] = useState(initialTheme)
  const setTheme = (v) => {
    setThemeState(v)
    try { localStorage.setItem('plusone.theme', v) } catch { /* ignore */ }
  }
  const [mode, setMode] = useState('light')
  useEffect(() => {
    const phone = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const mode = theme === 'auto' ? (phone.matches ? 'dark' : 'light') : theme
      setMode(mode)
      document.documentElement.dataset.theme = mode
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'dark' ? '#0E0B0C' : '#FFFFFF')
    }
    apply()
    phone.addEventListener('change', apply)
    return () => phone.removeEventListener('change', apply)
  }, [theme])

  const [stack, setStack] = useState(['splash'])
  const screen = stack[stack.length - 1]
  const [profile, setProfile] = useState(DEFAULT_PROFILE)
  const [sel, setSel] = useState(null)
  const [pickFilm, setPickFilm] = useState(null)
  const [leadId, setLeadId] = useState(null)
  const [buddyId, setBuddyId] = useState(null)
  const [buddies, setBuddies] = useState([])
  const [deckIdx, setDeckIdx] = useState(0)
  const [seatOpt, setSeatOpt] = useState(0)
  const [mood, setMood] = useState(null)
  const [barId, setBarId] = useState(null)
  const [agStatus, setAgStatus] = useState(null)
  const [payMethod, setPayMethod] = useState(null)
  const [popcorn, setPopcorn] = useState(false)
  const [tickets, setTickets] = useState([])
  const [chats, setChats] = useState({})
  const [menu, setMenu] = useState(false)

  const go = (s, replace = false) => {
    setMenu(false)
    setStack((st) => (replace ? [...st.slice(0, -1), s] : [...st, s]))
  }
  const back = () => setStack((st) => (st.length > 1 ? st.slice(0, -1) : st))
  const restart = () => {
    setMenu(false)
    setStack(['splash']); setProfile(DEFAULT_PROFILE); setSel(null); setPickFilm(null)
    setLeadId(null); setBuddyId(null); setBuddies([]); setDeckIdx(0); setSeatOpt(0); setMood(null)
    setBarId(null); setAgStatus(null); setPayMethod(null); setPopcorn(false); setTickets([]); setChats({})
  }
  const toggleBuddy = (id) => setBuddies((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]))
  const addTicket = (ticket) => setTickets((list) => [ticket, ...list])
  const sendMessage = (id, text, reply) => {
    const add = (m) => setChats((all) => ({ ...all, [id]: [...(all[id] || []), m] }))
    const mine = (chats[id] || []).filter((m) => m.me).length
    add({ me: true, text })
    setTimeout(() => add(reply ? { me: false, l: reply } : { me: false, key: 'chat.r' + Math.min(mine + 1, 3) }), 1200)
  }

  const matches = useMemo(() => rankMatches(profile), [profile])
  // The one best match shown now: a film buddy you chose to book again, otherwise the next best by taste and age.
  const buddyPerson = buddyId ? PEOPLE.find((p) => p.id === buddyId) : null
  const shown = buddyPerson ? itemFor(profile, buddyPerson) : matches.length ? matches[deckIdx % matches.length] : null
  const groupOf = (item) => {
    if (!item || profile.mode !== 'group') return []
    const pool = matches.filter((m) => m.person.id !== item.person.id)
    return pool.slice(0, pool.length > 1 ? 2 : pool.length)
  }
  const others = groupOf(shown)
  const leadPerson = leadId ? PEOPLE.find((p) => p.id === leadId) : null
  const lead = leadPerson ? itemFor(profile, leadPerson) : null
  const party = 2 + (lead ? others.length : 0)
  const seats = sel ? currentSeats(sel.film.id, party, seatOpt) : null
  const bars = useBars(sel, mood, lead)

  const c = {
    profile, setProfile, sel, setSel, pickFilm, setPickFilm, leadId, setLeadId, buddyId, setBuddyId, buddies, toggleBuddy,
    deckIdx, setDeckIdx, seatOpt, setSeatOpt, mood, setMood, barId, setBarId, agStatus, setAgStatus, payMethod, setPayMethod,
    popcorn, setPopcorn, tickets, addTicket, chats, sendMessage,
    matches, shown, others, lead, party, seats, bars, go, back, restart,
  }

  useEffect(() => { window.scrollTo({ top: 0 }) }, [screen])

  let key = screen
  if (key === 'showtimes' && !pickFilm) key = 'films'
  if (NEEDS_SEL.includes(key) && !sel) key = 'films'
  if (NEEDS_LEAD.includes(key) && !lead) key = 'match'
  if (NEEDS_MOOD.includes(key) && !mood) key = 'mood'
  const Screen = SCREENS[key]

  const menuItems = [
    ['user', 'menu.profile', 'profile'],
    ['ticket', 'menu.tickets', 'tickets'],
    ['shield', 'menu.safety', 'safety'],
    ['star', 'menu.premium', 'premium'],
    ['help', 'menu.support', 'support'],
  ]

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="flex min-h-full justify-center">
        <div className="relative min-h-screen w-full max-w-md lg:max-w-6xl">
          {screen !== 'splash' && <Backdrop />}
          {screen !== 'splash' && (
            <header className="top-blend sticky top-0 z-30 flex items-center gap-2 px-4 py-3">
              {stack.length > 1 && (
                <button onClick={back} aria-label={t('back')} className="-ml-2 flex h-10 w-8 items-center justify-center"><Icon name="back" size={26} /></button>
              )}
              <div className="min-w-0 flex-1"><Logo /></div>
              <button onClick={() => go('safety')} aria-label={t('menu.safety')} className="flex h-10 items-center gap-1 px-1 text-sm font-bold text-act">
                <Icon name="shield" size={18} /> {t('safety')}
              </button>
              <LangToggle />
              <button onClick={() => setMenu(true)} aria-label={t('menu')} className="flex h-10 w-9 items-center justify-center"><Icon name="menu" size={26} /></button>
            </header>
          )}

          <main key={key} className={screen === 'splash' ? '' : `screen-enter px-5 pb-8 pt-6 lg:mx-auto lg:w-full ${WIDE.includes(key) ? 'lg:max-w-5xl' : 'lg:max-w-xl'}`}>
            <Screen c={c} />
          </main>

          {menu && (
            <div className="fixed inset-0 z-50 flex justify-end bg-black/60" onClick={() => setMenu(false)}>
              <aside className="drawer flex h-full w-[82%] max-w-xs flex-col overflow-y-auto veil p-5 text-ink" onClick={(e) => e.stopPropagation()}>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-sans font-semibold tracking-tight text-2xl tracking-wide text-act">{t('menu')}</span>
                  <button onClick={() => setMenu(false)} aria-label={t('close')} className="flex h-10 w-10 items-center justify-center"><Icon name="x" /></button>
                </div>
                {menuItems.map(([ic, k, s]) => (
                  <button key={s} onClick={() => go(s)} className="flex w-full items-center gap-3 border-b border-line py-4 text-left font-semibold"><span className="text-act"><Icon name={ic} /></span> {t(k)}</button>
                ))}
                <div className="flex items-center justify-between border-b border-line py-3 font-semibold"><span>{t('menu.language')}</span><LangSwitch /></div>
                <div className="py-3">
                  <div className="font-semibold">{t('menu.look')}</div>
                  <div className="flex">
                    {['light', 'dark'].map((v) => <button key={v} onClick={() => setTheme(v)} aria-pressed={mode === v} className={`min-h-[40px] pr-5 text-base ${mode === v ? '' : 'text-soft'}`}><span className={mode === v ? 'marked' : ''}>{t('look.' + v)}</span></button>)}
                  </div>
                </div>
                <button onClick={restart} className="mt-auto flex w-full items-center justify-center gap-2 glass py-4 font-bold"><Icon name="refresh" size={18} /> {t('restart')}</button>
              </aside>
            </div>
          )}
        </div>
      </div>
    </LangContext.Provider>
  )
}
