import { useMemo, useState } from 'react'
import { useStore } from '../store'
import type { Activity } from '../store'
import { ACTIVITY_TYPES } from '../constants'
import { calcHawks, formatDate, formatMins } from '../utils'

export default function History() {
  const { activities, deleteActivity, resetAll } = useStore()
  const [confirmReset, setConfirmReset] = useState(false)

  const totalMinutes = useMemo(
    () => activities.reduce((s, a) => s + a.duration, 0),
    [activities]
  )

  const sorted = useMemo(
    () => [...activities].sort((a, b) => {
      if (b.date !== a.date) return b.date.localeCompare(a.date)
      return b.createdAt.localeCompare(a.createdAt)
    }),
    [activities]
  )

  function getIcon(key: string) {
    return ACTIVITY_TYPES.find(a => a.key === key)?.icon ?? '⭐'
  }
  function getLabel(key: string) {
    return ACTIVITY_TYPES.find(a => a.key === key)?.label ?? key
  }

  return (
    <div className="flex flex-col gap-3 p-4 pb-24">
      {/* Totals header */}
      <div className="bg-brand-blue rounded-2xl px-4 py-3 text-white flex items-center justify-between">
        <div>
          <p className="text-xs text-white/60">TOTAL</p>
          <p className="font-bold text-lg">{formatMins(totalMinutes)} · {calcHawks(totalMinutes)} 🦅</p>
        </div>
        <span className="text-3xl">📋</span>
      </div>

      {/* Activity list */}
      {sorted.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🪹</p>
          <p className="font-semibold">No activities yet</p>
          <p className="text-sm">Let's get moving! 🦅</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {sorted.map((a: Activity) => (
            <ActivityRow
              key={a.id}
              activity={a}
              icon={getIcon(a.activityType)}
              label={getLabel(a.activityType)}
              onDelete={() => deleteActivity(a.id)}
            />
          ))}
        </div>
      )}

      {/* Reset */}
      {activities.length > 0 && (
        <div className="text-center mt-4 pb-4">
          {confirmReset ? (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-sm font-semibold text-red-700 mb-3">
                Delete all activities? This cannot be undone.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 py-2 rounded-lg border border-gray-200 text-gray-500 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => { resetAll(); setConfirmReset(false) }}
                  className="flex-1 py-2 rounded-lg bg-red-500 text-white text-sm font-bold"
                >
                  Reset all
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setConfirmReset(true)}
              className="text-xs text-gray-400 underline underline-offset-2"
            >
              Reset all data
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function ActivityRow({
  activity,
  icon,
  label,
  onDelete,
}: {
  activity: Activity
  icon: string
  label: string
  onDelete: () => void
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm px-4 py-3 flex items-center gap-3">
      <span className="text-2xl shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-brand-blue text-sm">{label}</p>
        <p className="text-xs text-gray-400">
          {formatDate(activity.date)} · {formatMins(activity.duration)}
        </p>
        {activity.note && (
          <p className="text-xs text-gray-500 mt-0.5 truncate">{activity.note}</p>
        )}
      </div>
      <button
        onClick={onDelete}
        className="shrink-0 p-2 text-gray-300 hover:text-red-400 active:scale-95
                   transition-all rounded-lg"
        aria-label="Delete activity"
      >
        🗑️
      </button>
    </div>
  )
}
