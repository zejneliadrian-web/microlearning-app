import { useCallback, useEffect, useState } from 'react'

interface ProgressState {
  xp: number
  streak: number
  lastActiveDate: string | null
  completedIds: string[]
}

const STORAGE_KEY = 'microlearn.progress.v1'

function todayStr(): string {
  return new Date().toISOString().slice(0, 10)
}

function daysBetween(a: string, b: string): number {
  const ms = new Date(b).getTime() - new Date(a).getTime()
  return Math.round(ms / (1000 * 60 * 60 * 24))
}

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore corrupt storage
  }
  return { xp: 0, streak: 0, lastActiveDate: null, completedIds: [] }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const recordCompletion = useCallback((lessonId: string, correct: boolean) => {
    setState((prev) => {
      const today = todayStr()
      let streak = prev.streak
      if (!prev.lastActiveDate) {
        streak = 1
      } else {
        const diff = daysBetween(prev.lastActiveDate, today)
        if (diff === 0) streak = prev.streak || 1
        else if (diff === 1) streak = prev.streak + 1
        else streak = 1
      }
      const alreadyDone = prev.completedIds.includes(lessonId)
      return {
        xp: prev.xp + (correct ? 10 : 5),
        streak,
        lastActiveDate: today,
        completedIds: alreadyDone ? prev.completedIds : [...prev.completedIds, lessonId],
      }
    })
  }, [])

  return { ...state, recordCompletion }
}
