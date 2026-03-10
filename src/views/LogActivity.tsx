import { useState } from 'react'
import { useStore } from '../store'
import ActivityTypeGrid from '../components/ActivityTypeGrid'
import DurationInput from '../components/DurationInput'
import { getMilestone, todayISO } from '../utils'
import { CHALLENGE_START, CHALLENGE_END } from '../constants'

interface Props {
  onSave: (newMilestone: string | null) => void
  onCancel: () => void
}

export default function LogActivity({ onSave, onCancel }: Props) {
  const { addActivity, activities, settings } = useStore()

  const [date, setDate] = useState(todayISO())
  const [activityType, setActivityType] = useState('')
  const [duration, setDuration] = useState(15)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const handleSave = () => {
    if (!activityType) { setError('Please choose an activity.'); return }
    if (duration < 1) { setError('Duration must be at least 1 minute.'); return }

    const prevTotal = activities.reduce((s, a) => s + a.duration, 0)
    const prevMilestone = getMilestone(prevTotal)

    addActivity({ date, activityType, duration, note: note.trim() || undefined })

    const newTotal = prevTotal + duration
    const newMilestone = getMilestone(newTotal)
    const isNewMilestone =
      newMilestone &&
      newMilestone !== prevMilestone &&
      !settings.seenMilestones.includes(newMilestone)

    onSave(isNewMilestone ? newMilestone : null)
  }

  return (
    <div className="flex flex-col gap-4 p-4 pb-24">
      <h2 className="text-xl font-black text-brand-blue">Log Activity</h2>

      {/* Date */}
      <div>
        <label className="block text-sm font-semibold text-gray-500 mb-1">Date</label>
        <input
          type="date"
          value={date}
          min={CHALLENGE_START}
          max={CHALLENGE_END}
          onChange={e => setDate(e.target.value)}
          className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5
                     text-brand-blue font-semibold bg-white outline-none
                     focus:border-brand-gold"
        />
      </div>

      {/* Activity type */}
      <div>
        <label className="block text-sm font-semibold text-gray-500 mb-2">Activity</label>
        <ActivityTypeGrid selected={activityType} onSelect={key => { setActivityType(key); setError('') }} />
      </div>

      {/* Duration */}
      <div>
        <label className="block text-sm font-semibold text-gray-500 mb-2">Duration</label>
        <DurationInput value={duration} onChange={setDuration} />
      </div>

      {/* Note */}
      <div>
        <label className="block text-sm font-semibold text-gray-500 mb-1">
          Note <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="e.g. played full match, 2 laps of the park…"
          rows={2}
          className="w-full border-2 border-gray-200 rounded-xl px-3 py-2.5
                     text-brand-blue bg-white outline-none focus:border-brand-gold
                     resize-none text-sm"
        />
      </div>

      {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

      {/* Actions */}
      <div className="flex gap-3 mt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3.5 rounded-xl border-2 border-gray-200
                     text-gray-500 font-semibold active:scale-95 transition-all"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="flex-[2] py-3.5 rounded-xl bg-brand-gold
                     text-brand-blue font-black text-base
                     active:scale-95 transition-all shadow-sm"
        >
          Save Activity 🦅
        </button>
      </div>
    </div>
  )
}
