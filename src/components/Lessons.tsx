import { useState } from 'react'
import { LESSONS, type Lesson } from '../data/lessons'
import { Figure } from './Figure'
import { arabicVoiceAvailable, speakArabic, stopSpeaking } from '../lib/speak'
import type { StoreApi } from '../hooks/useStore'

export function Lessons({ api }: { api: StoreApi }) {
  const [open, setOpen] = useState<Lesson | null>(null)
  if (open) return <Reader lesson={open} api={api} onClose={() => setOpen(null)} />
  const done = api.store.lessonsDone
  return (
    <div className="mx-auto w-full max-w-xl px-5 pb-8 pt-6">
      <h1 className="text-2xl font-semibold text-amber-100">Lektioner</h1>
      <p className="mt-1 text-sm text-stone-400">
        {done.length} av {LESSONS.length} klara. Ta dem i ordning.
      </p>
      <ol className="mt-5 space-y-3">
        {LESSONS.map((l, n) => {
          const isDone = done.includes(l.id)
          return (
            <li key={l.id}>
              <button
                onClick={() => setOpen(l)}
                className="flex w-full items-center gap-4 rounded-2xl border border-emerald-900/60 bg-emerald-950/40 p-4 text-left hover:border-amber-200/40"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                    isDone ? 'bg-amber-200 text-emerald-950' : 'bg-stone-800 text-stone-300'
                  }`}
                >
                  {isDone ? '✓' : n + 1}
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-amber-50">{l.title}</span>
                  <span className="block text-sm text-stone-400">
                    {l.summary} · {l.minutes} min
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function Reader({ lesson, api, onClose }: { lesson: Lesson; api: StoreApi; onClose: () => void }) {
  const [i, setI] = useState(0)
  const [msg, setMsg] = useState('')
  const slide = lesson.slides[i]
  const last = i === lesson.slides.length - 1

  const next = () => {
    stopSpeaking()
    if (last) {
      api.completeLesson(lesson.id)
      onClose()
    } else setI(i + 1)
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-xl flex-col px-5 pb-4 pt-4">
      <header className="flex items-center gap-3">
        <button onClick={onClose} aria-label="Stäng" className="rounded-full p-2 text-stone-400 hover:bg-stone-800">
          ✕
        </button>
        <div className="flex flex-1 gap-1" aria-hidden>
          {lesson.slides.map((_, n) => (
            <div key={n} className={`h-1.5 flex-1 rounded-full ${n <= i ? 'bg-amber-200' : 'bg-stone-800'}`} />
          ))}
        </div>
      </header>
      <main className="mt-4 flex-1 overflow-y-auto">
        <p className="text-xs uppercase tracking-wide text-stone-500">{lesson.title}</p>
        <h2 className="mt-1 text-2xl font-semibold text-amber-100">{slide.heading}</h2>
        {slide.figure && <Figure posture={slide.figure} className="mx-auto mt-3 h-44 w-full max-w-[18rem]" />}
        {slide.arabic && (
          <div className="mt-4 rounded-2xl bg-emerald-950/50 p-4 text-center">
            <p lang="ar" dir="rtl" className="arabic text-[1.7rem] leading-[2.1] text-amber-50">
              {slide.arabic.split('۝').map((v, n) => (
                <span key={n} className="block">
                  {v.trim()}
                </span>
              ))}
            </p>
            {slide.translit && <p className="mt-3 italic text-emerald-100/90">{slide.translit}</p>}
            {slide.swedish && <p className="mt-3 text-sm text-stone-300">{slide.swedish}</p>}
            <button
              onClick={() => {
                if (!arabicVoiceAvailable() || !speakArabic(slide.arabic!)) setMsg('Din webbläsare saknar en arabisk röst.')
                else setMsg('')
              }}
              className="mt-3 rounded-full border border-stone-600 px-4 py-1.5 text-sm text-stone-200"
            >
              🔊 Lyssna
            </button>
            {msg && <p className="mt-2 text-xs text-amber-300/80">{msg}</p>}
          </div>
        )}
        {slide.body && (
          <ul className="mt-4 space-y-3 leading-relaxed text-stone-300">
            {slide.body.map((b, n) => (
              <li key={n} className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-200/70" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </main>
      <footer className="mt-3 flex gap-3">
        <button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} className="btn px-6">
          ←
        </button>
        <button onClick={next} className="flex-1 rounded-full bg-amber-200 py-3 font-semibold text-emerald-950">
          {last ? 'Klar' : 'Nästa'}
        </button>
      </footer>
    </div>
  )
}
