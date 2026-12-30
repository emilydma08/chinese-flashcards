import { dayTotals } from '../lib/progress.js'
import { useProgress } from '../storage/useProgress.jsx'
import Track from './Track.jsx'

export default function Goal() {
  const { state, today } = useProgress()
  const { rounds } = dayTotals(state, today)
  const goal = state.settings.dailyGoal
  const text = rounds >= goal
    ? `${rounds} done · goal of ${goal} met ✓`
    : `${rounds} of ${goal}`
  return (
    <section className="panel" aria-label="Daily goal">
      <div className="panelrow">
        <strong>Rounds today</strong>
        <span>{text}</span>
      </div>
      <Track value={rounds} max={goal} label="Rounds toward today’s goal" />
    </section>
  )
}
