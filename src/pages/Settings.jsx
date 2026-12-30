import { useEffect, useState } from 'react'
import { MAX_GOAL } from '../lib/progress.js'
import { clearRounds } from '../storage/savedRounds.js'
import { useProgress } from '../storage/useProgress.jsx'

const SYNC_TEXT = {
  local: 'Saved in this browser only. Sync isn’t set up yet, so other devices won’t see it.',
  saved: 'Saved and up to date on all your devices.',
  pending: 'Saved on this device. It will sync when you’re connected.',
  offline: 'You’re offline. Showing the last copy saved on this device.',
  failed: 'Your latest changes could not be saved. Check your connection and reload the page.',
}

export default function Settings() {
  const { state, sync, email, store } = useProgress()
  const goal = state.settings.dailyGoal
  const setGoal = (dailyGoal) => store.apply({ settings: { dailyGoal } })

  return (
    <>
      <header className="top"><h1>Settings</h1></header>

      <section className="panel">
        <h2>Daily goal</h2>
        <p className="sub">Any finished round counts. You can always do more.</p>
        <div className="stepper">
          <button type="button" aria-label="Fewer rounds" disabled={goal <= 1} onClick={() => setGoal(goal - 1)}>−</button>
          <output aria-live="polite">{goal} {goal === 1 ? 'round' : 'rounds'} a day</output>
          <button type="button" aria-label="More rounds" disabled={goal >= MAX_GOAL} onClick={() => setGoal(goal + 1)}>+</button>
        </div>
      </section>

      <section className="panel">
        <h2>Your progress</h2>
        <p className="sub">{SYNC_TEXT[sync]}</p>
        {email && (
          <div className="account">
            <span>Signed in as {email}</span>
            <button className="textbtn" type="button" onClick={() => store.signOut()}>Sign out</button>
          </div>
        )}
        <StartOver onConfirm={() => { clearRounds(); store.reset() }} />
      </section>
    </>
  )
}

/* Two taps to confirm, and the first one wears off. */
function StartOver({ onConfirm }) {
  const [armed, setArmed] = useState(false)
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!armed) return
    const timer = setTimeout(() => setArmed(false), 4000)
    return () => clearTimeout(timer)
  }, [armed])

  function press() {
    if (armed) {
      onConfirm()
      setDone(true)
    }
    setArmed(!armed)
  }
  return (
    <div className="resetrow">
      <button className="textbtn" type="button" onClick={press}>
        {armed ? 'Tap again to erase everything' : 'Start over (erase my progress)'}
      </button>
      {done && !armed && <span role="status">Progress erased.</span>}
    </div>
  )
}
