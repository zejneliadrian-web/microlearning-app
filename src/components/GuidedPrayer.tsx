import { useEffect, useMemo, useRef, useState } from 'react'
import { PRAYERS, buildSteps, totalSeconds, type Prayer } from '../data/prayer'
import { Figure } from './Figure'
import { arabicVoiceAvailable, speakArabic, stopSpeaking } from '../lib/speak'
import type { StoreApi } from '../hooks/useStore'

const SPEED = { slow: 1.7, normal: 1, fast: 0.75 } as const

export function GuidedPrayer({ api }: { api: StoreApi }) {
  const [prayer, setPrayer] = useState<Prayer | null>(null)
  if (!prayer) return <Picker api={api} onPick={setPrayer} />
  return <Player key={prayer.id} prayer={prayer} api={api} onExit={() => setPrayer(null)} />
}

function Picker({ api, onPick }: { api: StoreApi; onPick: (p: Prayer) => void }) {
  const { store } = api
  return (
    <div className="mx-auto w-full max-w-xl px-5 pb-8 pt-6">
      <h1 className="text-2xl font-semibold text-amber-100">Välj en bön</h1>
      <p className="mt-1 text-sm text-stone-400">
        Du leds genom hela bönen, ett moment i taget, med arabiska, translitterering och svenska.
      </p>
      <ul className="mt-5 space-y-3">
        {PRAYERS.map((p) => (
          <li key={p.id}>
            <button
              onClick={() => onPick(p)}
              className="w-full rounded-2xl border border-emerald-900/60 bg-emerald-950/40 p-4 text-left transition hover:border-amber-200/40 hover:bg-emerald-950/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-200"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-lg font-medium text-amber-50">
                  {p.name} <span className="text-sm font-normal text-stone-400">· {p.sv}</span>
                </span>
                <span className="rounded-full bg-amber-200/10 px-2.5 py-0.5 text-sm text-amber-200">
                  {p.rakat} rak{'’'}a
                </span>
              </div>
              <p className="mt-1 text-sm text-stone-400">{p.time}</p>
              <p className="mt-0.5 text-xs text-stone-500">
                {p.aloud} · {p.sunnah}
              </p>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-6 text-sm text-stone-400">
        <span>
          🔥 Serie: <b className="text-amber-100">{store.streak}</b> dagar
        </span>
        <span>
          🕌 Böner: <b className="text-amber-100">{store.prayers}</b>
        </span>
      </div>
      <p className="mt-6 rounded-xl bg-stone-900/60 p-3 text-xs leading-relaxed text-stone-500">
        Appen följer hanafi-skolan och är ett stöd för att lära sig, inte en ersättning för en lärare. Be en imam eller kunnig person
        lyssna och rätta dig.
      </p>
    </div>
  )
}

function Player({ prayer, api, onExit }: { prayer: Prayer; api: StoreApi; onExit: () => void }) {
  const { settings } = api.store
  const steps = useMemo(() => buildSteps(prayer), [prayer])
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [elapsed, setElapsed] = useState(0)
  const [done, setDone] = useState(false)
  const [voiceMsg, setVoiceMsg] = useState('')
  const recorded = useRef(false)

  const step = steps[i]
  const duration = step.seconds * SPEED[settings.speed] * 1000

  useEffect(() => {
    if (!playing || done) return
    const t = setInterval(() => setElapsed((e) => e + 100), 100)
    return () => clearInterval(t)
  }, [playing, done])

  useEffect(() => {
    if (elapsed < duration) return
    if (i < steps.length - 1) {
      setI(i + 1)
      setElapsed(0)
    } else {
      setDone(true)
      setPlaying(false)
    }
  }, [elapsed, duration, i, steps.length])

  useEffect(() => {
    if (done && !recorded.current) {
      recorded.current = true
      api.completePrayer()
    }
  }, [done, api])

  useEffect(() => () => stopSpeaking(), [])

  const go = (n: number) => {
    stopSpeaking()
    setI(Math.max(0, Math.min(steps.length - 1, n)))
    setElapsed(0)
  }

  const listen = () => {
    if (!step.arabic) return
    if (!arabicVoiceAvailable() || !speakArabic(step.arabic)) {
      setVoiceMsg('Din webbläsare saknar en arabisk röst. Prova Chrome eller Safari, eller installera arabiskt röstpaket.')
    } else setVoiceMsg('')
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(i + 1)
      else if (e.key === 'ArrowLeft') go(i - 1)
      else if (e.key === ' ') {
        e.preventDefault()
        setPlaying((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (done) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center">
        <div className="text-5xl">🤲</div>
        <h2 className="mt-4 text-2xl font-semibold text-amber-100">Bönen är klar</h2>
        <p className="mt-2 text-stone-400">
          Du gick igenom {prayer.name} ({prayer.rakat} rak{'’'}a). Upprepa gärna: det är så det sätter sig.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={() => {
              recorded.current = false
              setDone(false)
              go(0)
              setPlaying(true)
            }}
            className="rounded-full bg-amber-200 px-5 py-2.5 font-medium text-emerald-950"
          >
            Be igen
          </button>
          <button onClick={onExit} className="rounded-full border border-stone-600 px-5 py-2.5 text-stone-200">
            Välj en annan
          </button>
        </div>
      </div>
    )
  }

  const total = totalSeconds(steps)
  const pct = (i / steps.length) * 100
  const remaining = Math.max(0, Math.round(total * (1 - i / steps.length)))

  return (
    <div className="mx-auto flex h-full w-full max-w-xl flex-col px-4 pb-3 pt-3">
      <header className="flex items-center gap-3">
        <button onClick={onExit} aria-label="Avsluta" className="rounded-full p-2 text-stone-400 hover:bg-stone-800">
          ✕
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex justify-between text-xs text-stone-400">
            <span>
              {prayer.name} · rak{'’'}a {step.rakat} av {prayer.rakat}
            </span>
            <span>
              ~{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')} kvar
            </span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-stone-800" role="progressbar" aria-valuenow={Math.round(pct)}>
            <div className="h-full bg-amber-200 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </header>

      <main className="mt-2 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[18rem]">
          <Figure posture={step.posture} className="h-44 w-full" />
        </div>
        <h2 className="text-center text-xl font-semibold text-amber-100">
          {step.title}
          {step.repeat ? <span className="ml-2 text-sm font-normal text-amber-200/70">× {step.repeat}</span> : null}
        </h2>

        {step.arabic && (
          <div className="mt-3 rounded-2xl bg-emerald-950/50 p-4 text-center">
            <p lang="ar" dir="rtl" className="arabic leading-[2.1] text-amber-50" style={{ fontSize: `${1.6 * settings.textSize}rem` }}>
              {step.arabic.split('۝').map((v, n) => (
                <span key={n} className="block">
                  {v.trim()}
                </span>
              ))}
            </p>
            {step.translit && (
              <p className="mt-3 italic text-emerald-100/90" style={{ fontSize: `${1 * settings.textSize}rem` }}>
                {step.translit}
              </p>
            )}
            {step.swedish && (
              <p className="mt-3 text-stone-300" style={{ fontSize: `${0.95 * settings.textSize}rem` }}>
                {step.swedish}
              </p>
            )}
          </div>
        )}
        {settings.explain && (
          <p className="mt-3 rounded-xl border border-stone-800 p-3 text-sm leading-relaxed text-stone-400">{step.note}</p>
        )}
        {voiceMsg && <p className="mt-2 text-xs text-amber-300/80">{voiceMsg}</p>}
      </main>

      <div className="mt-2 h-1 overflow-hidden rounded-full bg-stone-800">
        <div className="h-full bg-emerald-400/70" style={{ width: `${Math.min(100, (elapsed / duration) * 100)}%` }} />
      </div>

      <footer className="mt-3 flex items-center justify-between gap-2">
        <button onClick={() => go(i - 1)} disabled={i === 0} className="btn" aria-label="Föregående">
          ←
        </button>
        <button onClick={listen} disabled={!step.arabic} className="btn" aria-label="Lyssna på uttal">
          🔊
        </button>
        <button
          onClick={() => setPlaying((p) => !p)}
          className="rounded-full bg-amber-200 px-8 py-3 font-semibold text-emerald-950"
        >
          {playing ? 'Pausa' : 'Fortsätt'}
        </button>
        <button onClick={() => go(i + 1)} className="btn" aria-label="Nästa">
          →
        </button>
      </footer>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-xs text-stone-400">
        <label className="flex items-center gap-1">
          Text
          <input
            type="range"
            min={0.85}
            max={1.6}
            step={0.05}
            value={settings.textSize}
            onChange={(e) => api.setSettings({ textSize: Number(e.target.value) })}
            className="w-16 accent-amber-200"
          />
        </label>
        <div className="flex overflow-hidden rounded-full border border-stone-700">
          {(['slow', 'normal', 'fast'] as const).map((s) => (
            <button
              key={s}
              onClick={() => api.setSettings({ speed: s })}
              className={`px-2.5 py-1 ${settings.speed === s ? 'bg-stone-700 text-amber-100' : ''}`}
            >
              {s === 'slow' ? 'Långsamt' : s === 'normal' ? 'Normalt' : 'Snabbt'}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-1">
          <input
            type="checkbox"
            checked={settings.explain}
            onChange={(e) => api.setSettings({ explain: e.target.checked })}
            className="accent-amber-200"
          />
          Förklaring
        </label>
      </div>
    </div>
  )
}
