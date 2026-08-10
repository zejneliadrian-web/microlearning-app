interface Props {
  xp: number
  streak: number
  category: string
  onCategoryChange: () => void
}

export function StatsBar({ xp, streak, category, onCategoryChange }: Props) {
  return (
    <div className="fixed top-0 inset-x-0 z-20 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/60 to-transparent text-white">
      <button
        onClick={onCategoryChange}
        className="flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1.5 text-sm font-medium active:scale-95 transition"
      >
        {category}
        <span aria-hidden>▾</span>
      </button>
      <div className="flex items-center gap-3 text-sm font-semibold">
        <span className="flex items-center gap-1 rounded-full bg-white/15 backdrop-blur px-3 py-1.5">
          🔥 {streak}
        </span>
        <span className="flex items-center gap-1 rounded-full bg-white/15 backdrop-blur px-3 py-1.5">
          ⭐ {xp}
        </span>
      </div>
    </div>
  )
}
