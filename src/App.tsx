import { useState } from 'react'
import { useStore } from './hooks/useStore'
import { GuidedPrayer } from './components/GuidedPrayer'
import { Lessons } from './components/Lessons'
import { Quiz } from './components/Quiz'

const TABS = [
  { id: 'pray', label: 'Be', icon: '🕌' },
  { id: 'learn', label: 'Lär dig', icon: '📖' },
  { id: 'quiz', label: 'Repetera', icon: '✨' },
] as const

export default function App() {
  const api = useStore()
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('pray')

  return (
    <div className="flex h-full flex-col bg-[#08110e] text-stone-100">
      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === 'pray' && <GuidedPrayer api={api} />}
        {tab === 'learn' && <Lessons api={api} />}
        {tab === 'quiz' && <Quiz api={api} />}
      </div>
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
