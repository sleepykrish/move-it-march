import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Activity {
  id: string
  date: string
  activityType: string
  duration: number
  note?: string
  createdAt: string
}

interface AppSettings {
  childName: string
  seenMilestones: string[]
}

interface Store {
  activities: Activity[]
  settings: AppSettings
  addActivity: (a: Omit<Activity, 'id' | 'createdAt'>) => void
  deleteActivity: (id: string) => void
  setChildName: (name: string) => void
  markMilestoneSeen: (key: string) => void
  resetAll: () => void
}

const defaultSettings: AppSettings = {
  childName: '',
  seenMilestones: [],
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      activities: [],
      settings: defaultSettings,

      addActivity: (a) =>
        set((s) => ({
          activities: [
            ...s.activities,
            { ...a, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
          ],
        })),

      deleteActivity: (id) =>
        set((s) => ({ activities: s.activities.filter((a) => a.id !== id) })),

      setChildName: (name) =>
        set((s) => ({ settings: { ...s.settings, childName: name } })),

      markMilestoneSeen: (key) =>
        set((s) => ({
          settings: {
            ...s.settings,
            seenMilestones: s.settings.seenMilestones.includes(key)
              ? s.settings.seenMilestones
              : [...s.settings.seenMilestones, key],
          },
        })),

      resetAll: () =>
        set({ activities: [], settings: defaultSettings }),
    }),
    { name: 'move-it-march' }
  )
)
