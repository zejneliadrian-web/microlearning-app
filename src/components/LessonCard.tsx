import { useState } from 'react'
import type { Lesson } from '../types'

interface Props {
  lesson: Lesson
  onAnswered: (correct: boolean) => void
}

const CARD_THEMES: Record<string, string> = {
  Vetenskap: 'from-sky-600 to-blue-900',
  Historia: 'from-amber-600 to-orange-900',
  Språk: 'from-emerald-600 to-teal-900',
  Ekonomi: 'from-yellow-600 to-orange-800',
  Psykologi: 'from-pink-600 to-rose-900',
  Teknik: 'from-indigo-600 to-violet-900',
}

export function LessonCard({ lesson, onAnswered }: Props) {
  const [showQuiz, setShowQuiz] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)

  const theme = CARD_THEMES[lesson.category] ?? 'from-neutral-700 to-neutral-900'

  function handleSelect(index: number) {
    if (selected !== null) return
    setSelected(index)
    onAnswered(lesson.quiz.options[index].correct)
  }

  return (
    <section
      className={`snap-item relative flex h-screen w-full flex-shrink-0 flex-col justify-end overflow-hidden bg-gradient-to-br ${theme} text-white`}
    >
      <div className="flex flex-1 flex-col justify-center px-6 pt-20">
        <span className="mb-3 w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur">
          {lesson.category}
        </span>
        <h1 className="mb-4 text-3xl font-bold leading-tight">{lesson.title}</h1>
        <p className="mb-4 text-lg font-medium text-white/90">{lesson.hook}</p>
        <p className="text-base leading-relaxed text-white/80">{lesson.body}</p>

        {showQuiz && (
          <div className="mt-6 rounded-2xl bg-black/25 p-4 backdrop-blur">
            <p className="mb-3 font-semibold">{lesson.quiz.question}</p>
            <div className="flex flex-col gap-2">
              {lesson.quiz.options.map((opt, i) => {
                const isSelected = selected === i
                const isCorrect = opt.correct
                let cls = 'bg-white/10 active:bg-white/20'
                if (selected !== null) {
                  if (isCorrect) cls = 'bg-emerald-500'
                  else if (isSelected) cls = 'bg-red-500'
                  else cls = 'bg-white/10 opacity-50'
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={selected !== null}
                    className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition ${cls}`}
                  >
                    {opt.text}
                  </button>
                )
              })}
            </div>
            {selected !== null && (
              <p className="mt-3 text-sm text-white/90">💡 {lesson.funFact}</p>
            )}
          </div>
        )}
      </div>

      <div className="px-6 pb-10 pt-4">
        {!showQuiz ? (
          <button
            onClick={() => setShowQuiz(true)}
            className="w-full rounded-2xl bg-white py-3.5 text-center text-base font-semibold text-black active:scale-[0.98] transition"
          >
            Testa dig själv →
          </button>
        ) : (
          <p className="text-center text-sm text-white/60">
            {selected === null ? 'Välj ett svar' : 'Scrolla för nästa lektion ↓'}
          </p>
        )}
      </div>
    </section>
  )
}
