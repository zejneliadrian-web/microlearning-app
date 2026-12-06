import { useMemo, useState } from 'react'
import { QUESTIONS, type Question } from '../data/quiz'
import type { StoreApi } from '../hooks/useStore'

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)

export function Quiz({ api }: { api: StoreApi }) {
  const [session, setSession] = useState<Question[] | null>(null)
  const { cards } = api.store

  const due = useMemo(() => {
    const now = Date.now()
    return QUESTIONS.filter((q) => !cards[q.id] || cards[q.id].due <= now)
  }, [cards])
  const mastered = QUESTIONS.filter((q) => (cards[q.id]?.box ?? 0) >= 3).length

  if (session) return <Round questions={session} api={api} onDone={() => setSession(null)} />

  return (
    <div className="mx-auto w-full max-w-xl px-5 pb-8 pt-6">
      <h1 className="text-2xl font-semibold text-amber-100">Quiz och repetition</h1>
      <p className="mt-1 text-sm text-stone-400">
        Frågor du missar kommer tillbaka snart. Frågor du kan dyker upp med längre mellanrum.
      </p>
      <div className="mt-5 rounded-2xl border border-emerald-900/60 bg-emerald-950/40 p-5">
        <p className="text-3xl font-semibold text-amber-100">{due.length}</p>
        <p className="text-sm text-stone-400">frågor väntar på repetition</p>
        <p className="mt-3 text-sm text-stone-400">
          Du kan {mastered} av {QUESTIONS.length} säkert.
        </p>
        <button
          disabled={due.length === 0}
          onClick={() => setSession(shuffle(due).slice(0, 10))}
          className="mt-4 w-full rounded-full bg-amber-200 py-3 font-semibold text-emerald-950 disabled:opacity-40"
        >
          {due.length ? 'Starta (upp till 10 frågor)' : 'Allt repeterat för nu'}
        </button>
        <button
          onClick={() => setSession(shuffle(QUESTIONS).slice(0, 10))}
          className="mt-2 w-full rounded-full border border-stone-600 py-3 text-stone-200"
        >
          Blandad övning
        </button>
      </div>
    </div>
  )
}

function Round({ questions, api, onDone }: { questions: Question[]; api: StoreApi; onDone: () => void }) {
  const [queue, setQueue] = useState(questions)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState({ ok: 0, total: 0 })
  const q = queue[0]
  const order = useMemo(() => (q ? shuffle(q.options.map((_, n) => n)) : []), [q])

  if (!q) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
        <div className="text-5xl">✨</div>
        <h2 className="mt-4 text-2xl font-semibold text-amber-100">Bra jobbat</h2>
        <p className="mt-2 text-stone-400">
          {score.ok} av {score.total} rätt på första försöket.
        </p>
        <button onClick={onDone} className="mt-6 rounded-full bg-amber-200 px-8 py-3 font-semibold text-emerald-950">
          Klar
        </button>
      </div>
    )
  }

  const choose = (n: number) => {
    if (picked !== null) return
    setPicked(n)
    const ok = n === q.answer
    api.answer(q.id, ok)
    setScore((s) => ({ ok: s.ok + (ok ? 1 : 0), total: s.total + 1 }))
  }
  const next = () => {
    const ok = picked === q.answer
    setQueue((cur) => [...cur.slice(1), ...(ok ? [] : [q])])
    setPicked(null)
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-xl flex-col px-5 pb-4 pt-4">
      <header className="flex items-center gap-3">
        <button onClick={onDone} aria-label="Avsluta" className="rounded-full p-2 text-stone-400 hover:bg-stone-800">
          ✕
        </button>
        <span className="text-sm text-stone-400">{queue.length} kvar</span>
      </header>
      <main className="mt-6 flex-1">
        <h2 className="text-xl font-semibold text-amber-100">{q.q}</h2>
        <ul className="mt-5 space-y-3">
          {order.map((n) => {
            const state =
              picked === null ? '' : n === q.answer ? 'border-emerald-400 bg-emerald-900/50' : n === picked ? 'border-rose-400 bg-rose-950/50' : 'opacity-60'
            return (
              <li key={n}>
                <button
                  onClick={() => choose(n)}
                  className={`w-full rounded-2xl border border-stone-700 p-4 text-left text-stone-100 ${state}`}
                >
                  {q.options[n]}
                </button>
              </li>
            )
          })}
        </ul>
        {picked !== null && (
          <p className="mt-4 rounded-xl bg-stone-900/70 p-3 text-sm text-stone-300">
            {picked === q.answer ? '✓ Rätt. ' : '✗ Inte riktigt. '}
            {q.explain}
          </p>
        )}
      </main>
      <button
        onClick={next}
        disabled={picked === null}
        className="mt-3 w-full rounded-full bg-amber-200 py-3 font-semibold text-emerald-950 disabled:opacity-30"
      >
        Nästa
      </button>
    </div>
  )
}
