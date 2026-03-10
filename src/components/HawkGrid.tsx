import { TOTAL_HAWKS } from '../constants'
import { calcHawks } from '../utils'

interface Props {
  totalMinutes: number
}

export default function HawkGrid({ totalMinutes }: Props) {
  const earned = Math.min(calcHawks(totalMinutes), TOTAL_HAWKS)

  return (
    <div className="bg-white rounded-2xl shadow-sm px-4 py-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-brand-blue">Your Hawks</span>
        <span className="text-sm font-bold text-brand-blue">
          {earned} 🦅 / {TOTAL_HAWKS}
        </span>
      </div>
      <div className="grid gap-0.5" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
        {Array.from({ length: TOTAL_HAWKS }, (_, i) => (
          <span
            key={i}
            className="text-center leading-none select-none"
            style={{ fontSize: 'clamp(14px, 4vw, 22px)' }}
          >
            {i < earned ? '🦅' : '🪹'}
          </span>
        ))}
      </div>
    </div>
  )
}
