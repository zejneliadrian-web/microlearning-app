import { useEffect, useState } from 'react'
import type { StoreApi } from './useStore'
import { NAMES, fmt, windowTimes, type Timed } from '../lib/times'
import { show } from '../lib/notify'

export const keyOf = (p: Timed) => `${p.dayKey}-${p.id}`

/** Kontrollerar var sekund om en notis ska skickas eller ett larm ska visas. */
export function useScheduler(api: StoreApi) {
  const { store, markFired } = api
  const [active, setActive] = useState<Timed | null>(null)

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      let alarm: Timed | null = null
      for (const p of windowTimes(now)) {
        const mode = store.alerts[p.id]
        if (mode === 'none') continue
        const key = keyOf(p)
        const wantsNotice = mode === 'notice' || mode === 'both'
        const wantsAlarm = mode === 'alarm' || mode === 'both'

        // Förvarning
        if (wantsNotice && store.prewarn > 0) {
          const pre = new Date(p.time.getTime() - store.prewarn * 60000)
          if (now >= pre && now < p.time && !store.fired[`${key}-pre`]) {
            markFired(`${key}-pre`)
            void show(`${NAMES[p.id]} om ${store.prewarn} min`, `Bönetid kl. ${fmt(p.time)} i Halmstad. Dags att göra wudūʾ.`, `${key}-pre`)
          }
        }
        // Bönetid
        if (now >= p.time && now < p.until) {
          if (wantsNotice && !store.fired[key]) {
            markFired(key)
            void show(`Det är dags för ${NAMES[p.id]}`, `Bönetiden började kl. ${fmt(p.time)}.`, key)
          }
          if (wantsAlarm && !store.acked[key] && !alarm) alarm = p
        }
      }
      setActive((cur) => (cur && alarm && keyOf(cur) === keyOf(alarm) ? cur : alarm))
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [store.alerts, store.prewarn, store.acked, store.fired, markFired])

  return { active, setActive }
}
