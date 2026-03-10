import { ACTIVITY_TYPES } from '../constants'

interface Props {
  selected: string
  onSelect: (key: string) => void
}

export default function ActivityTypeGrid({ selected, onSelect }: Props) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {ACTIVITY_TYPES.map(({ key, label, icon }) => {
        const isSelected = selected === key
        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            className={`
              flex flex-col items-center justify-center gap-1 p-3 rounded-xl border-2
              min-h-[72px] transition-all active:scale-95
              ${isSelected
                ? 'border-brand-gold bg-yellow-50 shadow-md'
                : 'border-gray-200 bg-white'}
            `}
          >
            <span className="text-2xl leading-none">{icon}</span>
            <span className="text-xs font-medium text-brand-blue leading-tight text-center">
              {label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
