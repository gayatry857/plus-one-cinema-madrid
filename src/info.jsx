import { useState } from 'react'
import { useI18n } from './i18n.jsx'
import { Button, Headline, Icon, Title } from './ui.jsx'
import { SharePlan, Ticket } from './flow.jsx'

export function Safety({ c }) {
  const { t } = useI18n()
  const [emName, setEmName] = useState('')
  const [emSaved, setEmSaved] = useState(false)
  const [done, setDone] = useState(null)
  const who = c.lead ? c.lead.person.name : t('saf.lastMatch')
  return (
    <div>
      <Title sub={t('saf.sub')}>{t('saf.head')}</Title>
      {[1, 2, 3, 4].map((n) => (
        <section key={n} className="border-t border-line py-4">
          <h2 className="font-sans font-semibold tracking-tight text-2xl text-act">{t(`saf.${n}.t`)}</h2>
          <p className="mt-1 text-ink/80">{t(`saf.${n}.s`)}</p>
        </section>
      ))}

      <SharePlan c={c} />

      <section className="py-5">
        <h2 className="font-bold">{t('saf.em')}</h2>
        <p className="mb-2 text-sm text-soft">{t('saf.emSub')}</p>
        {emSaved ? (
          <p className="screen-enter bg-yellow p-3 font-semibold text-night">{t('saf.emDone', { name: emName || t('saf.emDefault') })}</p>
        ) : (
          <>
            <input className="field" aria-label={t('saf.emPh')} placeholder={t('saf.emPh')} value={emName} onChange={(e) => setEmName(e.target.value.slice(0, 20))} />
            <div className="mt-3"><Button variant="ghost" onClick={() => setEmSaved(true)}>{t('saf.emSave')}</Button></div>
          </>
        )}
      </section>

      <section className="border-t border-line py-5">
        <h2 className="font-bold">{t('saf.rb')}</h2>
        <p className="mb-4 text-sm text-soft">{t('saf.rbSub')}</p>
        {done ? (
          <p className="screen-enter text-sm font-semibold">{done === 'block' ? t('saf.blocked', { who }) : t('saf.reported', { who })}</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setDone('report')} className="min-h-[56px] px-2 font-bold underline decoration-yellow decoration-[3px] underline-offset-8">{t('saf.reportTap', { who })}</button>
            <button onClick={() => setDone('block')} className="min-h-[56px] bg-act px-2 font-bold text-actink">{t('saf.blockTap', { who })}</button>
          </div>
        )}
      </section>
    </div>
  )
}

export function Premium({ c }) {
  const { t } = useI18n()
  const [on, setOn] = useState(false)
  return (
    <div>
      <div className="-mx-5 -mt-6 bg-yellow px-5 py-8 text-night">
        <h1 className="font-display text-5xl uppercase">{t('prem.title').replace(/[[\]]/g, '')}</h1>
        <div className="mt-3 font-display text-7xl">{t('money.4.n')}<span className="font-sans text-lg font-semibold"> {t('prem.month')}</span></div>
        <div className="text-sm">{t('prem.cancel')}</div>
        {c.popcorn && <div className="mt-2 font-bold">{t('prem.free')}</div>}
      </div>
      {[1, 2, 3].map((n) => (
        <section key={n} className="border-b border-line py-4">
          <h2 className="font-bold">{t(`prem.${n}.t`)}</h2>
          <p className="text-sm text-soft">{t(`prem.${n}.s`)}</p>
        </section>
      ))}
      <div className="mt-6">
        {on ? (
          <p className="screen-enter text-center text-lg font-semibold">{t('prem.on')}</p>
        ) : (
          <Button onClick={() => setOn(true)}>{t('prem.start')}</Button>
        )}
        <div className="mt-3"><Button variant="ghost" onClick={() => c.back()}>{t('prem.later')}</Button></div>
      </div>
    </div>
  )
}

export function Support({ c }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(null)
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)
  return (
    <div>
      <Title>{t('sp.title')}</Title>
      {[1, 2, 3, 4].map((n) => (
        <section key={n} className="border-t border-line">
          <button onClick={() => setOpen(open === n ? null : n)} aria-expanded={open === n} className="flex min-h-[60px] w-full items-center justify-between gap-4 text-left font-bold">
            {t('sp.q' + n)}<span className="font-sans font-semibold tracking-tight text-2xl text-act">{open === n ? '-' : '+'}</span>
          </button>
          {open === n && <p className="screen-enter pb-4 text-ink/80">{t('sp.a' + n)}</p>}
        </section>
      ))}
      <button onClick={() => c.go('safety')} className="flex min-h-[56px] w-full items-center gap-2 border-y border-line font-bold text-act"><Icon name="shield" /> {t('menu.safety')}</button>
      <section className="pt-8">
        <h2 className="font-display text-3xl"><Headline>{t('sp.write')}</Headline></h2>
        {sent ? <p className="screen-enter mt-4 bg-yellow p-4 font-semibold text-night">{t('sp.sent')}</p> : (
          <>
            <textarea rows={3} className="field mt-3 resize-none py-3" aria-label={t('sp.ph')} placeholder={t('sp.ph')} value={msg} onChange={(e) => setMsg(e.target.value.slice(0, 400))} />
            <div className="mt-3"><Button disabled={!msg.trim()} onClick={() => setSent(true)}>{t('sp.send')}</Button></div>
          </>
        )}
      </section>
    </div>
  )
}

export function Tickets({ c }) {
  const { t } = useI18n()
  return (
    <div>
      <Title>{t('tk.title')}</Title>
      {c.tickets.length === 0 ? (
        <div className="space-y-5">
          <p className="text-soft">{t('tk.empty')}</p>
          <Button onClick={() => c.go('films')}>{t('tk.find')}</Button>
        </div>
      ) : (
        <div className="space-y-10">{c.tickets.map((ticket, i) => <Ticket key={i} ticket={ticket} />)}</div>
      )}
    </div>
  )
}
