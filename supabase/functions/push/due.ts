// Ren logik utan Deno-specifika importer, så att den kan testas med Node.
import { CalculationMethod, Coordinates, HighLatitudeRule, Madhab, PrayerTimes } from 'adhan'

const HALMSTAD = new Coordinates(56.6745, 12.8578)
const TZ = 'Europe/Stockholm'
const IDS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const
export type PrayerId = (typeof IDS)[number]
export type AlertMode = 'none' | 'notice' | 'alarm' | 'both'

export const NAMES: Record<PrayerId, string> = {
  fajr: 'Fajr',
  dhuhr: 'Dhuhr',
  asr: 'Asr',
  maghrib: 'Maghrib',
  isha: 'Isha',
}

export interface Prefs {
  alerts: Partial<Record<PrayerId, AlertMode>>
  prewarn: number
}

export interface Due {
  key: string
  title: string
  body: string
}

const fmt = (d: Date) => d.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit', timeZone: TZ })
const dayKey = (d: Date) => d.toLocaleDateString('sv-SE', { timeZone: TZ })

function timesFor(date: Date) {
  const p = CalculationMethod.MuslimWorldLeague()
  p.madhab = Madhab.Hanafi
  p.highLatitudeRule = HighLatitudeRule.recommended(HALMSTAD)
  const anchor = new Date(date)
  anchor.setUTCHours(12, 0, 0, 0)
  const t = new PrayerTimes(HALMSTAD, anchor, p)
  return { fajr: t.fajr, dhuhr: t.dhuhr, asr: t.asr, maghrib: t.maghrib, isha: t.isha }
}

/**
 * Vilka notiser ska skickas nu? Fönstret är 2 min så att en missad minut i cron inte tappar notisen.
 * Dubbletter stoppas av `key` (unik per prenumeration i databasen).
 */
export function dueNotifications(prefs: Prefs, now: Date, windowMs = 2 * 60000): Due[] {
  const out: Due[] = []
  for (const off of [-1, 0, 1]) {
    const day = new Date(now.getTime() + off * 86400000)
    const times = timesFor(day)
    for (const id of IDS) {
      const mode = prefs.alerts[id] ?? 'none'
      if (mode !== 'notice' && mode !== 'both') continue
      const t = times[id]
      const key = `${dayKey(t)}-${id}`
      const inWindow = (start: Date) => now >= start && now < new Date(start.getTime() + windowMs)

      if (prefs.prewarn > 0 && inWindow(new Date(t.getTime() - prefs.prewarn * 60000))) {
        out.push({
          key: `${key}-pre`,
          title: `${NAMES[id]} om ${prefs.prewarn} min`,
          body: `Bönetid kl. ${fmt(t)} i Halmstad. Dags att göra wudūʾ.`,
        })
      }
      if (inWindow(t)) {
        out.push({ key, title: `Det är dags för ${NAMES[id]}`, body: `Bönetiden började kl. ${fmt(t)}.` })
      }
    }
  }
  return out
}
