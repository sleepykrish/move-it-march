import { useState } from 'react'
import { useStore } from './store'
import Dashboard from './views/Dashboard'
import LogActivity from './views/LogActivity'
import History from './views/History'
import ConfettiOverlay from './components/ConfettiOverlay'

type View = 'dashboard' | 'log' | 'history'

const TABS: { key: View; label: string; icon: string }[] = [
  { key: 'dashboard', label: 'Home',    icon: '🏠' },
  { key: 'log',       label: 'Log',     icon: '➕' },
  { key: 'history',   label: 'History', icon: '📋' },
]

export default function App() {
  const { settings, setChildName } = useStore()
  const [view, setView] = useState<View>('dashboard')
  const [celebrateMilestone, setCelebrateMilestone] = useState<string | null>(null)
  const [nameInput, setNameInput] = useState('')

  // Onboarding gate
  if (!settings.childName) {
    return (
      <div className="min-h-screen bg-brand-blue flex flex-col items-center justify-center p-8">
        <div className="text-7xl mb-6 animate-bounce">🦅</div>
        <h1 className="text-3xl font-black text-white text-center mb-2">
          Move It March
        </h1>
        <p className="text-white/70 text-center mb-8">
          Harborough Hawks Challenge
        </p>
        <div className="w-full max-w-xs bg-white rounded-2xl p-6 shadow-xl">
          <label className="block text-sm font-bold text-brand-blue mb-2">
            What's your name?
          </label>
          <input
            type="text"
            value={nameInput}
            onChange={e => setNameInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && nameInput.trim() && setChildName(nameInput.trim())}
            placeholder="e.g. Isla"
            autoFocus
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3
                       text-brand-blue font-semibold text-lg outline-none
                       focus:border-brand-gold mb-4"
          />
          <button
            onClick={() => nameInput.trim() && setChildName(nameInput.trim())}
            className="w-full bg-brand-gold text-brand-blue font-black text-lg
                       py-3.5 rounded-xl active:scale-95 transition-all"
          >
            Let's go! 🦅
          </button>
        </div>
      </div>
    )
  }

  const handleSaveActivity = (newMilestone: string | null) => {
    if (newMilestone) {
      setCelebrateMilestone(newMilestone)
      useStore.getState().markMilestoneSeen(newMilestone)
    }
    setView('dashboard')
  }

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col max-w-lg mx-auto">
      {/* Top bar */}
      <header className="bg-brand-blue px-4 pt-4 pb-3 flex items-center justify-between shrink-0">
        <span className="text-2xl">🦅</span>
        <span className="text-white font-black text-base tracking-wide">Move It March</span>
        <span className="text-white/50 text-xs font-medium">Harborough Hawks</span>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {view === 'dashboard' && <Dashboard onLog={() => setView('log')} />}
        {view === 'log' && (
          <LogActivity
            onSave={handleSaveActivity}
            onCancel={() => setView('dashboard')}
          />
        )}
        {view === 'history' && <History />}
      </main>

      {/* Bottom tab bar */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto
                      bg-white border-t border-gray-200 flex z-40
                      safe-area-inset-bottom">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setView(tab.key)}
            className={`flex-1 flex flex-col items-center justify-center py-3 gap-0.5
                        transition-colors active:scale-95
                        ${view === tab.key ? 'text-brand-gold' : 'text-gray-400'}`}
          >
            <span className="text-xl leading-none">{tab.icon}</span>
            <span className="text-xs font-semibold">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Confetti overlay */}
      {celebrateMilestone && (
        <ConfettiOverlay
          milestoneKey={celebrateMilestone}
          onDone={() => setCelebrateMilestone(null)}
        />
      )}
    </div>
  )
}
