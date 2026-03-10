import { useMemo } from 'react'
import { useStore } from '../store'
import MilestoneBar from '../components/MilestoneBar'
import HawkGrid from '../components/HawkGrid'
import { calcHawks, daysLeft, formatMins, greeting, todayISO } from '../utils'

interface Props {
  onLog: () => void
}

export default function Dashboard({ onLog }: Props) {
  const { activities, settings } = useStore()

  const totalMinutes = useMemo(
    () => activities.reduce((s, a) => s + a.duration, 0),
    [activities]
  )

  const todayMinutes = useMemo(() => {
    const today = todayISO()
    return activities
      .filter(a => a.date === today)
      .reduce((s, a) => s + a.duration, 0)
  }, [activities])

  const left = daysLeft()

  return (
    <div className="flex flex-col gap-3 p-4 pb-24">
      {/* Header */}
      <div className="bg-brand-blue rounded-2xl p-4 text-white">
        <p className="text-lg font-bold">{greeting(settings.childName)}</p>
        <p className="text-sm text-white/70 mt-0.5">
          {left > 0 ? `${left} days left in the challenge` : 'Challenge complete! 🎉'}
        </p>
        <p className="text-xs text-white/50 mt-1">
          {formatMins(totalMinutes)} total · {calcHawks(totalMinutes)} 🦅 earned
        </p>
      </div>

      {/* Milestone progress */}
      <MilestoneBar totalMinutes={totalMinutes} />

      {/* Hawk grid */}
      <HawkGrid totalMinutes={totalMinutes} />

      {/* Today summary */}
      <div className="bg-white rounded-2xl shadow-sm px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-400 font-medium">TODAY</p>
          <p className="text-brand-blue font-bold">
            {todayMinutes > 0
              ? `${formatMins(todayMinutes)} · ${calcHawks(todayMinutes)} 🦅`
              : 'No activity logged yet'}
          </p>
        </div>
        <span className="text-3xl">{todayMinutes > 0 ? '🏃' : '😴'}</span>
      </div>

      {/* FAB */}
      <button
        onClick={onLog}
        className="fixed bottom-20 left-1/2 -translate-x-1/2
                   bg-brand-gold text-brand-blue font-black text-base
                   px-8 py-4 rounded-full shadow-lg active:scale-95 transition-all
                   flex items-center gap-2 whitespace-nowrap"
      >
        <span className="text-xl">＋</span> Log Activity
      </button>
    </div>
  )
}
