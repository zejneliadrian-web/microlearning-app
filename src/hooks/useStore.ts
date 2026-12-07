import { useCallback, useEffect, useState } from 'react'
import type { PrayerId } from '../lib/times'

export type AlertMode = 'none' | 'notice' | 'alarm' | 'both'

export interface Settings {
  textSize: number // 1 = normal
  speed: 'slow' | 'normal' | 'fast'
  explain: boolean
}

export interface CardState {
  box: number
  due: number
}

export interface Store {
  lessonsDone: string[]
  prayers: number
  lastDay: string
  streak: number
  cards: Record<string, CardState>
  settings: Settings
  alerts: Record<PrayerId, AlertMode>
  prewarn: number // minuter, 0 = av
  acked: Record<string, true> // larm som är avstängda med foto
  fired: Record<string, true> // notiser som redan skickats
}

const KEY = 'bon-app-v1'

const DEFAULT: Store = {
  lessonsDone: [],
  prayers: 0,
  lastDay: '',
  streak: 0,
  cards: {},
  settings: { textSize: 1, speed: 'normal', explain: true },
  alerts: { fajr: 'none', dhuhr: 'none', asr: 'none', maghrib: 'none', isha: 'none' },
  prewarn: 15,
  acked: {},
  fired: {},
}

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return DEFAULT
    const parsed = JSON.parse(raw) as Partial<Store>
    return {
      ...DEFAULT,
      ...parsed,
      settings: { ...DEFAULT.settings, ...parsed.settings },
      alerts: { ...DEFAULT.alerts, ...parsed.alerts },
    }
  } catch {
    return DEFAULT
  }
}

const day = (d = new Date()) => d.toISOString().slice(0, 10)

export function useStore() {
  const [store, setStore] = useState<Store>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(store))
    } catch {
      /* private mode etc. */
    }
  }, [store])

  const touchDay = (s: Store): Store => {
    const today = day()
    if (s.lastDay === today) return s
    const yesterday = day(new Date(Date.now() - 86400000))
    return { ...s, lastDay: today, streak: s.lastDay === yesterday ? s.streak + 1 : 1 }
  }

  const completePrayer = useCallback(() => {
    setStore((s) => touchDay({ ...s, prayers: s.prayers + 1 }))
  }, [])

  const completeLesson = useCallback((id: string) => {
    setStore((s) =>
      touchDay({ ...s, lessonsDone: s.lessonsDone.includes(id) ? s.lessonsDone : [...s.lessonsDone, id] }),
    )
  }, [])

  const answer = useCallback((id: string, correct: boolean) => {
    setStore((s) => {
      const prev = s.cards[id] ?? { box: 0, due: 0 }
      const box = correct ? Math.min(prev.box + 1, 5) : 0
      const days = [0, 1, 2, 4, 8, 16][box]
      return touchDay({ ...s, cards: { ...s.cards, [id]: { box, due: Date.now() + days * 86400000 } } })
    })
  }, [])

  const setSettings = useCallback((p: Partial<Settings>) => {
    setStore((s) => ({ ...s, settings: { ...s.settings, ...p } }))
  }, [])

  const setAlert = useCallback((id: PrayerId, mode: AlertMode) => {
    setStore((s) => ({ ...s, alerts: { ...s.alerts, [id]: mode } }))
  }, [])

  const setAllAlerts = useCallback((mode: AlertMode) => {
    setStore((s) => ({
      ...s,
      alerts: { fajr: mode, dhuhr: mode, asr: mode, maghrib: mode, isha: mode },
    }))
  }, [])

  const setPrewarn = useCallback((prewarn: number) => setStore((s) => ({ ...s, prewarn })), [])

  const prune = (m: Record<string, true>) => {
    const cutoff = new Date(Date.now() - 3 * 86400000).toISOString().slice(0, 10)
    return Object.fromEntries(Object.entries(m).filter(([k]) => k.slice(0, 10) >= cutoff)) as Record<string, true>
  }

  const ack = useCallback((key: string) => {
    setStore((s) => ({ ...s, acked: prune({ ...s.acked, [key]: true }) }))
  }, [])

  const markFired = useCallback((key: string) => {
    setStore((s) => (s.fired[key] ? s : { ...s, fired: prune({ ...s.fired, [key]: true }) }))
  }, [])

  return { store, setAlert, setAllAlerts, setPrewarn, ack, markFired, completePrayer, completeLesson, answer, setSettings }
}

export type StoreApi = ReturnType<typeof useStore>
