import { useMemo, useState } from 'react'
import type { Lesson } from '../types'
import { LessonCard } from './LessonCard'

interface Props {
  lessons: Lesson[]
  onAnswered: (lessonId: string, correct: boolean) => void
}

function shuffled<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function Feed({ lessons, onAnswered }: Props) {
  const [rounds, setRounds] = useState(1)

  const deck = useMemo(() => {
    const out: Lesson[] = []
    for (let r = 0; r < rounds; r++) out.push(...shuffled(lessons))
    return out
  }, [lessons, rounds])

  return (
    <div
      className="snap-scroll h-screen w-full"
      onScroll={(e) => {
        const el = e.currentTarget
        const nearEnd = el.scrollTop + el.clientHeight > el.scrollHeight - window.innerHeight * 2
        if (nearEnd) setRounds((r) => r + 1)
      }}
    >
      {deck.map((lesson, i) => (
        <LessonCard
          key={`${lesson.id}-${i}`}
          lesson={lesson}
          onAnswered={(correct) => onAnswered(lesson.id, correct)}
        />
      ))}
    </div>
  )
}
