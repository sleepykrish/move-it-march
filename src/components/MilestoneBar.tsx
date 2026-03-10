import { MILESTONES } from '../constants'
import { getMilestone, getNextMilestone } from '../utils'

interface Props {
  totalMinutes: number
}

export default function MilestoneBar({ totalMinutes }: Props) {
  const current = getMilestone(totalMinutes)
  const next = getNextMilestone(totalMinutes)
  const maxMinutes = 1000

  const pct = Math.min(100, (totalMinutes / maxMinutes) * 100)

  const currentMilestone = MILESTONES.find(m => m.key === current)

  return (
    <div className="px-4 py-3 bg-white rounded-2xl shadow-sm">
      {/* Status line */}
      <div className="flex items-center justify-between mb-2 text-sm">
        <span className="font-bold text-brand-blue text-base">
          {totalMinutes} min
        </span>
        <span className="text-gray-500">
          {current
            ? <span className="font-semibold" style={{ color: currentMilestone?.color }}>{currentMilestone?.icon} {currentMilestone?.label}!</span>
            : 'Keep going!'}
        </span>
      </div>

      {/* Bar */}
      <div className="relative h-5 bg-gray-100 rounded-full overflow-visible">
        {/* Fill */}
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #F7C61C 0%, #1B3A6B 100%)',
          }}
        />

        {/* Milestone markers */}
        {MILESTONES.map((m) => {
          const pos = (m.minutes / maxMinutes) * 100
          const reached = totalMinutes >= m.minutes
          return (
            <div
              key={m.key}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${pos}%` }}
            >
              <span
                className="text-base leading-none"
                style={{ filter: reached ? 'none' : 'grayscale(1) opacity(0.4)' }}
              >
                {m.icon}
              </span>
            </div>
          )
        })}
      </div>

      {/* Next target */}
      {next && (
        <p className="text-xs text-gray-400 mt-2 text-right">
          Next: {next.icon} {next.label} at {next.minutes} min
          {' '}({next.minutes - totalMinutes} to go)
        </p>
      )}
      {!next && (
        <p className="text-xs text-center mt-2 font-bold text-yellow-600">
          🏆 Harborough Hawks Active Champion!
        </p>
      )}
    </div>
  )
}
