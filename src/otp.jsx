import { useEffect, useState } from 'react'
import { useI18n } from './i18n.jsx'
import { Button, Title } from './ui.jsx'

// Phone check for the demo: no text message is sent and the number stays in this screen only.
// The code appears as a pretend message, and tapping the code field fills it in.
export function PhoneStep({ onDone }) {
  const { t } = useI18n()
  const [phone, setPhone] = useState('')
  const [sent, setSent] = useState('') // the code that was "sent"
  const [arrived, setArrived] = useState(false)
  const [code, setCode] = useState('')
  const digits = phone.replace(/\D/g, '')
  const send = () => {
    setSent(String(Math.floor(100000 + Math.random() * 900000)))
    setArrived(false)
    setCode('')
  }
  useEffect(() => {
    if (!sent) return
    const id = setTimeout(() => setArrived(true), 1200)
    return () => clearTimeout(id)
  }, [sent])
  const fill = () => { if (arrived) setCode(sent) }
  const right = sent && code === sent

  return (
    <div>
      <Title sub={t('otp.sub')}>{t('otp.title')}</Title>
      <p className="mb-6 text-sm font-semibold">{t('otp.demo')}</p>
      <label htmlFor="phone" className="block font-bold">{t('otp.phone')}</label>
      <div className="flex items-end gap-3">
        <span className="pb-3 text-lg text-soft">+34</span>
        <input id="phone" className="field flex-1" type="tel" inputMode="numeric" autoComplete="off" placeholder="600 000 000" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d ]/g, '').slice(0, 15))} />
      </div>

      {!sent ? (
        <div className="mt-8"><Button disabled={digits.length < 9} onClick={send}>{t('otp.send')}</Button></div>
      ) : (
        <div className="mt-8 space-y-5">
          <div>
            <label htmlFor="otp" className="block font-bold">{t('otp.code')}</label>
            <input id="otp" className="field text-center !text-3xl font-semibold tracking-[0.5em]" inputMode="numeric" autoComplete="one-time-code" value={code} onFocus={fill} onClick={fill} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} />
            {arrived && !code && <p className="mt-2 text-sm text-soft">{t('otp.tap')}</p>}
            {code.length === 6 && !right && <p className="mt-2 text-sm font-semibold text-act">{t('otp.wrong')}</p>}
          </div>
          {arrived ? (
            <button type="button" onClick={fill} className="glass screen-enter block w-full p-4 text-left">
              <span className="block text-sm font-bold">{t('otp.from')}</span>
              <span className="block">{t('otp.msg', { code: sent })}</span>
            </button>
          ) : <p className="text-soft">{t('otp.sending')}</p>}
          <Button disabled={!right} onClick={onDone}>{t('otp.verify')}</Button>
          <button type="button" onClick={send} className="w-full py-2 text-sm font-semibold text-soft">{t('otp.again')}</button>
        </div>
      )}
    </div>
  )
}
