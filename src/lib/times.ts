import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from 'adhan'

export const TZ = 'Europe/Stockholm'
const HALMSTAD = new Coordinates(56.6745, 12.8578)

export type PrayerId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'
export const PRAYER_IDS: PrayerId[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']

export const NAMES: Record<PrayerId, string> = {
  fajr: 'Fajr',
  dhuhr: 'Dhuhr',
  asr: 'Asr',
  maghrib: 'Maghrib',
  isha: 'Isha',
}

export interface Timed {
  id: PrayerId
  time: Date
  dayKey: string
  /** när larmfönstret slutar */
  until: Date
}

export const dayKey = (d: Date) => d.toLocaleDateString('sv-SE', { timeZone: TZ })
export const fmt = (d: Date) => d.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit', timeZone: TZ })

function params() {
  const p = CalculationMethod.MuslimWorldLeague()
  p.madhab = Madhab.Hanafi
  p.highLatitudeRule = HighLatitudeRule.recommended(HALMSTAD)
  return p
}

/** Alla fem bönetiderna för ett datum (kl. 12 används som anker så att datumet blir rätt oavsett tidszon). */
export function timesFor(date: Date): { list: Timed[]; sunrise: Date } {
  const anchor = new Date(date)
  anchor.setHours(12, 0, 0, 0)
  const t = new PrayerTimes(HALMSTAD, anchor, params())
  const key = dayKey(t.dhuhr)
  const times: [PrayerId, Date][] = [
    ['fajr', t.fajr],
    ['dhuhr', t.dhuhr],
    ['asr', t.asr],
    ['maghrib', t.maghrib],
    ['isha', t.isha],
  ]
  const list = times.map(([id, time], n) => {
    const next = times[n + 1]?.[1]
    const cap = new Date(time.getTime() + 90 * 60000)
    const natural = id === 'fajr' ? t.sunrise : next
    const until = natural && natural < cap ? natural : cap
    return { id, time, dayKey: key, until }
  })
  return { list, sunrise: t.sunrise }
}

/** Igår, idag och imorgon i tidsordning. */
export function windowTimes(now: Date): Timed[] {
  const out: Timed[] = []
  for (const off of [-1, 0, 1]) {
    const d = new Date(now.getTime() + off * 86400000)
    out.push(...timesFor(d).list)
  }
  return out.sort((a, b) => a.time.getTime() - b.time.getTime())
}

export function nextPrayer(now: Date): Timed {
  return windowTimes(now).find((p) => p.time > now) ?? windowTimes(now)[0]
}
