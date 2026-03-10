import { useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import { MILESTONES } from '../constants'

interface Props {
  milestoneKey: string
  onDone: () => void
}

export default function ConfettiOverlay({ milestoneKey, onDone }: Props) {
  const m = MILESTONES.find(x => x.key === milestoneKey)
  const firedRef = useRef(false)

  useEffect(() => {
    if (firedRef.current) return
    firedRef.current = true

    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#F7C61C', '#1B3A6B', '#ffffff', m?.color ?? '#F7C61C'],
    })

    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center
                 bg-brand-blue/80 backdrop-blur-sm"
      onClick={onDone}
    >
      <div className="text-center px-8 animate-bounce">
        <div className="text-8xl mb-4">{m?.icon ?? '🏆'}</div>
        <h2 className="text-3xl font-black text-white mb-2">
          {m?.label} Achieved!
        </h2>
        <p className="text-brand-gold font-bold text-lg">
          {m?.minutes} minutes of activity! 🦅
        </p>
        <p className="text-white/60 text-sm mt-4">Tap to continue</p>
      </div>
    </div>
  )
}
