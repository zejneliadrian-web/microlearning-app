interface Props {
  categories: readonly string[]
  active: string
  onSelect: (category: string) => void
  onClose: () => void
}

export function CategoryPicker({ categories, active, onSelect, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-30 flex items-end justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl bg-neutral-900 p-5 pb-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />
        <h2 className="mb-4 text-lg font-semibold">Välj ämne</h2>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => onSelect('Alla')}
            className={`rounded-xl px-4 py-3 text-left font-medium transition ${
              active === 'Alla' ? 'bg-purple-600' : 'bg-white/10 active:bg-white/20'
            }`}
          >
            Alla ämnen
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => onSelect(c)}
              className={`rounded-xl px-4 py-3 text-left font-medium transition ${
                active === c ? 'bg-purple-600' : 'bg-white/10 active:bg-white/20'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
