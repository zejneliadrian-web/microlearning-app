import { useEffect, useState } from 'react'
import { useStore } from './hooks/useStore'
import { GuidedPrayer } from './components/GuidedPrayer'
import { Lessons } from './components/Lessons'
import { Quiz } from './components/Quiz'
import { Times } from './components/Times'
import { AlarmScreen } from './components/AlarmScreen'
import { useScheduler, keyOf } from './hooks/useScheduler'
import { unlockAudio } from './lib/alarmSound'
import { registerSW } from './lib/notify'
import { currentSubscription, pushConfigured, syncPush } from './lib/push'
import { timesFor, type Timed } from './lib/times'

const TABS = [
  { id: 'pray', label: 'Be', icon: '🕌' },
  { id: 'times', label: 'Tider', icon: '⏰' },
  { id: 'learn', label: 'Lär dig', icon: '📖' },
  { id: 'quiz', label: 'Repetera', icon: '✨' },
] as const

export default function App() {
  const api = useStore()
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('pray')
  const { active } = useScheduler(api)
  const [test, setTest] = useState<Timed | null>(null)
  const alarm = active ?? test

  // Håll push-servern i synk när du ändrar vilka bönor som ska notifiera.
  useEffect(() => {
    if (!pushConfigured) return
    const t = setTimeout(() => {
      void currentSubscription()
        .then((s) => s && syncPush(api.store.alerts, api.store.prewarn))
        .catch(() => undefined)
    }, 800)
    return () => clearTimeout(t)
  }, [api.store.alerts, api.store.prewarn])

  useEffect(() => {
    void registerSW()
    const unlock = () => unlockAudio()
    window.addEventListener('pointerdown', unlock, { once: true })
    return () => window.removeEventListener('pointerdown', unlock)
  }, [])

  return (
    <div className="flex h-full flex-col bg-[#08110e] text-stone-100">
      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === 'pray' && <GuidedPrayer api={api} />}
        {tab === 'times' && (
          <Times
            api={api}
            onTestAlarm={() => setTest({ ...timesFor(new Date()).list[0], id: 'fajr', time: new Date(), dayKey: 'test' })}
          />
        )}
        {tab === 'learn' && <Lessons api={api} />}
        {tab === 'quiz' && <Quiz api={api} />}
      </div>
      {alarm && (
        <AlarmScreen
          key={keyOf(alarm)}
          prayer={alarm}
          onDismiss={() => {
            if (alarm.dayKey === 'test') setTest(null)
            else api.ack(keyOf(alarm))
          }}
        />
      )}
      <nav className="flex border-t border-emerald-950 bg-[#0a1713] pb-[env(safe-area-inset-bottom)]">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            aria-current={tab === t.id}
            className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs ${
              tab === t.id ? 'text-amber-200' : 'text-stone-500'
            }`}
          >
            <span className="text-lg">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
