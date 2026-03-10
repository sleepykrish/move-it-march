export const CHALLENGE_START = '2026-02-27'
export const CHALLENGE_END = '2026-03-26'
export const TOTAL_HAWKS = 67
export const MINUTES_PER_HAWK = 15

export const ACTIVITY_TYPES = [
  { key: 'football',   label: 'Football',          icon: '⚽' },
  { key: 'running',    label: 'Running',            icon: '🏃' },
  { key: 'cycling',    label: 'Cycling',            icon: '🚴' },
  { key: 'swimming',   label: 'Swimming',           icon: '🏊' },
  { key: 'walking',    label: 'Walking',            icon: '🚶' },
  { key: 'tennis',     label: 'Tennis',             icon: '🎾' },
  { key: 'martial',    label: 'Martial Arts',       icon: '🥋' },
  { key: 'dance',      label: 'Dance',              icon: '💃' },
  { key: 'gymnastics', label: 'Gymnastics',         icon: '🤸' },
  { key: 'workout',    label: 'Joe Wicks',          icon: '💪' },
  { key: 'team',       label: 'Team Sports',        icon: '🏅' },
  { key: 'play',       label: 'Active Play',        icon: '🛝' },
  { key: 'other',      label: 'Other',              icon: '⭐' },
] as const

export type ActivityKey = typeof ACTIVITY_TYPES[number]['key']

export const MILESTONES = [
  { key: 'bronze',   label: 'Bronze',   icon: '🥉', minutes: 250,  color: '#CD7F32' },
  { key: 'silver',   label: 'Silver',   icon: '🥈', minutes: 500,  color: '#A8A9AD' },
  { key: 'gold',     label: 'Gold',     icon: '🥇', minutes: 750,  color: '#FFD700' },
  { key: 'platinum', label: 'Platinum', icon: '🏆', minutes: 1000, color: '#9DB4C0' },
] as const

export type MilestoneKey = typeof MILESTONES[number]['key']
