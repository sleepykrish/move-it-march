import { MILESTONES, MINUTES_PER_HAWK, CHALLENGE_END } from './constants'
import type { MilestoneKey } from './constants'

export function calcHawks(totalMinutes: number): number {
  return Math.floor(totalMinutes / MINUTES_PER_HAWK)
}

export function getMilestone(totalMinutes: number): MilestoneKey | null {
  for (let i = MILESTONES.length - 1; i >= 0; i--) {
    if (totalMinutes >= MILESTONES[i].minutes) return MILESTONES[i].key
  }
  return null
}

export function getNextMilestone(totalMinutes: number) {
  return MILESTONES.find(m => totalMinutes < m.minutes) ?? null
}

export function formatMins(minutes: number): string {
  if (minutes < 60) return `${minutes}m`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

export function daysLeft(): number {
  const end = new Date(CHALLENGE_END)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  end.setHours(0, 0, 0, 0)
  return Math.max(0, Math.round((end.getTime() - today.getTime()) / 86400000))
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

export function greeting(name: string): string {
  const hour = new Date().getHours()
  const time = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'
  return `Good ${time}, ${name}! 🦅`
}

export function formatDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}
