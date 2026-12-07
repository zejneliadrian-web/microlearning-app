import { useEffect, useState } from 'react'
import { NAMES, fmt, nextPrayer, timesFor } from '../lib/times'
import { askPermission, isIOS, isStandalone, permission, show } from '../lib/notify'
import { unlockAudio } from '../lib/alarmSound'
import { currentSubscription, disablePush, enablePush, pushConfigured, pushSupported } from '../lib/push'
import type { AlertMode, StoreApi } from '../hooks/useStore'

const MODES: { id: AlertMode; label: string }[] = [
  { id: 'none', label: 'Inget' },
  { id: 'notice', label: 'Notis' },
  { id: 'alarm', label: 'Larm' },
  { id: 'both', label: 'Båda' },
]

export function Times({ api, onTestAlarm }: { api: StoreApi; onTestAlarm: () => void }) {
  const { store } = api
  const [now, setNow] = useState(() => new Date())
  const [perm, setPerm] = useState(permission())
  const [pushOn, setPushOn] = useState(false)
  const [pushMsg, setPushMsg] = useState('')
  useEffect(() => {
    void currentSubscription().then((s) => setPushOn(!!s)).catch(() => undefined)
  }, [])
  const togglePush = async () => {
    setPushMsg('')
    try {
      if (pushOn) {
        await disablePush()
        setPushOn(false)
      } else {
        const p = await askPermission()
        setPerm(p)
        if (p !== 'granted') return setPushMsg('Du måste tillåta notiser först.')
        await enablePush(store.alerts, store.prewarn)
        setPushOn(true)
      }
    } catch {
      setPushMsg('Det gick inte att ansluta till servern. Försök igen senare.')
    }
  }
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const { list, sunrise } = timesFor(now)
  const next = nextPrayer(now)
  const diff = Math.max(0, Math.floor((next.time.getTime() - now.getTime()) / 1000))
  const hh = Math.floor(diff / 3600)
  const mm = Math.floor((diff % 3600) / 60)
  const ss = diff % 60
  const needsNotice = Object.values(store.alerts).some((m) => m === 'notice' || m === 'both')
  const ios = isIOS()

  return (
    <div className="mx-auto w-full max-w-xl px-5 pb-8 pt-6">
      <h1 className="text-2xl font-semibold text-amber-100">Bönetider · Halmstad</h1>
      <p className="mt-1 text-sm text-stone-400">
        Muslim World League, hanafi-asr. Soluppgång {fmt(sunrise)}.
      </p>

      <div className="mt-4 rounded-2xl border border-emerald-900/60 bg-emerald-950/40 p-4 text-center">
        <p className="text-sm text-stone-400">Nästa: {NAMES[next.id]} kl. {fmt(next.time)}</p>
        <p className="mt-1 text-3xl font-semibold tabular-nums text-amber-100">
          {String(hh).padStart(2, '0')}:{String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}
        </p>
      </div>

      <ul className="mt-5 space-y-3">
        {list.map((p) => (
          <li
            key={p.id}
            className={`rounded-2xl border p-3 ${next.id === p.id && next.dayKey === p.dayKey ? 'border-amber-200/50' : 'border-stone-800'}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-amber-50">{NAMES[p.id]}</span>
              <span className="text-lg tabular-nums text-amber-100">{fmt(p.time)}</span>
            </div>
            <div className="mt-2 flex overflow-hidden rounded-full border border-stone-700 text-sm" role="radiogroup" aria-label={`Påminnelse för ${NAMES[p.id]}`}>
              {MODES.map((m) => (
                <button
                  key={m.id}
                  role="radio"
                  aria-checked={store.alerts[p.id] === m.id}
                  onClick={() => {
                    unlockAudio()
                    api.setAlert(p.id, m.id)
                  }}
                  className={`flex-1 py-1.5 ${store.alerts[p.id] === m.id ? 'bg-amber-200 font-medium text-emerald-950' : 'text-stone-300'}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-stone-400">
        <span>Sätt alla till:</span>
        {MODES.map((m) => (
          <button key={m.id} onClick={() => { unlockAudio(); api.setAllAlerts(m.id) }} className="rounded-full border border-stone-700 px-3 py-1">
            {m.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-stone-800 p-4 text-sm">
        <label className="flex items-center justify-between gap-3 text-stone-300">
          Förvarning (för Notis och Båda)
          <select
            value={store.prewarn}
            onChange={(e) => api.setPrewarn(Number(e.target.value))}
            className="rounded-lg border border-stone-700 bg-stone-900 px-2 py-1"
          >
            <option value={0}>Av</option>
            <option value={10}>10 min</option>
            <option value={15}>15 min</option>
            <option value={30}>30 min</option>
          </select>
        </label>

        <div className="mt-4 border-t border-stone-800 pt-4">
          <p className="text-stone-300">
            Notiser:{' '}
            <b className={perm === 'granted' ? 'text-emerald-300' : 'text-amber-300'}>
              {perm === 'granted' ? 'på' : perm === 'denied' ? 'blockerade i inställningar' : perm === 'unsupported' ? 'stöds inte här' : 'inte tillåtna än'}
            </b>
          </p>
          {perm !== 'granted' && perm !== 'unsupported' && perm !== 'denied' && (
            <button
              onClick={async () => setPerm(await askPermission())}
              className="mt-2 rounded-full bg-amber-200 px-5 py-2 font-medium text-emerald-950"
            >
              Tillåt notiser
            </button>
          )}
          {perm === 'granted' && (
            <button onClick={() => void show('Test', 'Notiser fungerar.', 'test')} className="mt-2 mr-2 rounded-full border border-stone-600 px-4 py-2 text-stone-200">
              Testa notis
            </button>
          )}
          <button onClick={() => { unlockAudio(); onTestAlarm() }} className="mt-2 rounded-full border border-stone-600 px-4 py-2 text-stone-200">
            Testa larm
          </button>
          {needsNotice && perm !== 'granted' && (
            <p className="mt-2 text-xs text-amber-300/90">Du har valt notiser men har inte tillåtit dem än.</p>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-stone-800 p-4 text-sm">
        <p className="font-medium text-stone-200">Bakgrundsnotiser (push)</p>
        {!pushConfigured ? (
          <p className="mt-1 text-xs text-stone-500">
            Inte kopplat till någon server än. Se PUSH.md i projektet för hur du slår på det.
          </p>
        ) : !pushSupported() ? (
          <p className="mt-1 text-xs text-amber-300/90">
            Den här webbläsaren stöder inte push. På iPhone: lägg till appen på hemskärmen först.
          </p>
        ) : (
          <>
            <p className="mt-1 text-xs text-stone-400">
              Skickar notis även när appen är stängd, för de bönor du satt till Notis eller Båda.
            </p>
            <button onClick={() => void togglePush()} className="mt-3 rounded-full bg-amber-200 px-5 py-2 font-medium text-emerald-950">
              {pushOn ? 'Stäng av bakgrundsnotiser' : 'Slå på bakgrundsnotiser'}
            </button>
            {pushOn && <p className="mt-2 text-xs text-emerald-300">Bakgrundsnotiser är på.</p>}
            {pushMsg && <p className="mt-2 text-xs text-amber-300/90">{pushMsg}</p>}
          </>
        )}
      </div>

      <div className="mt-4 rounded-2xl bg-stone-900/60 p-4 text-xs leading-relaxed text-stone-400">
        <p className="font-medium text-stone-300">Viktigt om iPhone</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-4">
          {ios && !isStandalone() && (
            <li className="text-amber-300/90">
              Tryck på Dela i Safari och välj ”Lägg till på hemskärmen”, öppna sedan appen därifrån. Utan det går det inte att få notiser på iPhone.
            </li>
          )}
          <li>
            Larm och notiser kommer från den här appen och <b>fungerar bara när appen är öppen eller nyss varit öppen</b>. iOS tillåter inte att en webbapp väcker telefonen när den är helt stängd.
          </li>
          <li>Öppnar du appen efter bönetiden och inte tagit bild än, visas larmet direkt.</li>
          <li>Sätt gärna ett vanligt alarm i klockappen som ”backup”.</li>
          <li>Tider vid sommar: fajr och isha beräknas med högbreddsregel eftersom natten är ljus. Jämför gärna med din moské.</li>
        </ul>
      </div>
    </div>
  )
}
