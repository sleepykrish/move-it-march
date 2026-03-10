interface Props {
  value: number
  onChange: (v: number) => void
}

const QUICK = [5, 10, 15]

export default function DurationInput({ value, onChange }: Props) {
  const adjust = (delta: number) => onChange(Math.max(1, value + delta))

  return (
    <div className="flex items-center gap-2">
      {QUICK.map((delta) => (
        <button
          key={delta}
          type="button"
          onClick={() => adjust(delta)}
          className="flex-1 py-2 rounded-xl border-2 border-gray-200 bg-white
                     text-sm font-semibold text-brand-blue active:scale-95 transition-all"
        >
          +{delta}
        </button>
      ))}
      <input
        type="number"
        min={1}
        value={value}
        onChange={(e) => onChange(Math.max(1, parseInt(e.target.value) || 1))}
        className="w-20 text-center py-2 rounded-xl border-2 border-brand-gold
                   font-bold text-lg text-brand-blue bg-yellow-50 outline-none"
      />
      <span className="text-sm text-gray-500 shrink-0">min</span>
    </div>
  )
}
