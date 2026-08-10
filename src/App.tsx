import { useMemo, useState } from 'react'
import { CATEGORIES, lessons } from './data/lessons'
import { useProgress } from './hooks/useProgress'
import { StatsBar } from './components/StatsBar'
import { CategoryPicker } from './components/CategoryPicker'
import { Feed } from './components/Feed'

export default function App() {
  const { xp, streak, recordCompletion } = useProgress()
  const [category, setCategory] = useState('Alla')
  const [pickerOpen, setPickerOpen] = useState(false)

  const filtered = useMemo(
    () => (category === 'Alla' ? lessons : lessons.filter((l) => l.category === category)),
    [category],
  )

  return (
    <div className="relative h-screen w-full bg-black">
      <StatsBar
        xp={xp}
        streak={streak}
        category={category === 'Alla' ? 'Alla ämnen' : category}
        onCategoryChange={() => setPickerOpen(true)}
      />
      <Feed lessons={filtered} onAnswered={recordCompletion} />
      {pickerOpen && (
        <CategoryPicker
          categories={CATEGORIES}
          active={category}
          onSelect={(c) => {
            setCategory(c)
            setPickerOpen(false)
          }}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  )
}
