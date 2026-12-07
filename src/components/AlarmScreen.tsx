import { useEffect, useRef, useState } from 'react'
import { NAMES, fmt, type Timed } from '../lib/times'
import { startAlarmSound, stopAlarmSound } from '../lib/alarmSound'
import { preload, verifyPhoto } from '../lib/verify'

export function AlarmScreen({ prayer, onDismiss }: { prayer: Timed; onDismiss: () => void }) {
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [fails, setFails] = useState(0)
  const [hold, setHold] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const holdTimer = useRef<number | null>(null)

  useEffect(() => {
    startAlarmSound()
    preload()
    return stopAlarmSound
  }, [])

  const done = () => {
    stopAlarmSound()
    onDismiss()
  }

  const onFile = async (f: File | undefined) => {
    if (!f) return
    setBusy(true)
    setMsg('Kollar bilden…')
    try {
      const v = await verifyPhoto(f)
      if (v.ok) return done()
      setFails((n) => n + 1)
      setMsg(`Jag ser inte en vask eller bönematta (såg: ${v.top}). Ta en ny bild närmare.`)
    } catch {
      // Modellen kunde inte laddas (offline?). Då godtas ett foto så att larmet inte fastnar.
      setMsg('Kunde inte kontrollera bilden (offline?). Foto godtogs.')
      setTimeout(done, 800)
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }

  const startHold = () => {
    const t0 = Date.now()
    holdTimer.current = window.setInterval(() => {
      const p = Math.min(1, (Date.now() - t0) / 5000)
      setHold(p)
      if (p >= 1) {
        if (holdTimer.current) clearInterval(holdTimer.current)
        done()
      }
    }, 100)
  }
  const endHold = () => {
    if (holdTimer.current) clearInterval(holdTimer.current)
    setHold(0)
  }

  return (
    <div role="alertdialog" aria-label="Bönelarm" className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08110e] px-6 text-center">
      <div className="alarm-pulse text-6xl">🕌</div>
      <h1 className="mt-6 text-3xl font-semibold text-amber-100">Dags för {NAMES[prayer.id]}</h1>
      <p className="mt-2 text-stone-400">Bönetiden började kl. {fmt(prayer.time)}</p>
      <p className="mt-6 max-w-xs text-stone-300">
        Ta en bild på en vask eller din bönematta för att stänga av larmet.
      </p>
      <input
        ref={input}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => void onFile(e.target.files?.[0])}
      />
      <button
        onClick={() => input.current?.click()}
        disabled={busy}
        className="mt-6 w-full max-w-xs rounded-full bg-amber-200 py-4 text-lg font-semibold text-emerald-950 disabled:opacity-50"
      >
        {busy ? 'Kontrollerar…' : '📷 Ta bild'}
      </button>
      {msg && <p className="mt-4 max-w-xs text-sm text-amber-300/90" role="status">{msg}</p>}
      {fails >= 3 && (
        <button
          onPointerDown={startHold}
          onPointerUp={endHold}
          onPointerLeave={endHold}
          className="relative mt-8 overflow-hidden rounded-full border border-stone-600 px-6 py-2.5 text-sm text-stone-400"
        >
          <span className="absolute inset-y-0 left-0 bg-stone-700/70" style={{ width: `${hold * 100}%` }} />
          <span className="relative">Håll 5 s för att stänga av ändå</span>
        </button>
      )}
    </div>
  )
}
