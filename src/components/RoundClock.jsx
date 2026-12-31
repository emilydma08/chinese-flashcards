import { useEffect, useState } from 'react'
import { clockText } from '../lib/dates.js'

const ACTIVITY = ['pointerdown', 'pointermove', 'keydown']

/* Shows the round's time and decides when it counts: only while this page is visible and
   in use. `onStop` gets the time whenever the count stops, because a phone may close the
   app without warning. */
export default function RoundClock({ stopwatch, onStop }) {
  const [seconds, setSeconds] = useState(() => stopwatch.seconds())
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    function stop() {
      stopwatch.stop()
      onStop(stopwatch.seconds())
    }
    const active = () => stopwatch.touch()
    const onVisibility = () => (document.hidden ? stop() : active())

    onVisibility()
    ACTIVITY.forEach((type) => document.addEventListener(type, active))
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pagehide', stop)
    const timer = setInterval(() => {
      setSeconds(stopwatch.seconds())
      setPaused(stopwatch.isPaused())
    }, 250)
    return () => {
      ACTIVITY.forEach((type) => document.removeEventListener(type, active))
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', stop)
      clearInterval(timer)
      stop()
    }
  }, [stopwatch, onStop])

  return (
    <span role="timer" aria-label="Time on this round" className={paused ? 'clock paused' : 'clock'}>
      {paused && 'Paused · '}{clockText(seconds)}
    </span>
  )
}
