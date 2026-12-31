import { Fragment } from 'react'
import { durationParts, weekday } from '../lib/dates.js'
import { timeStats } from '../lib/progress.js'
import { useProgress } from '../storage/useProgress.jsx'

function Duration({ seconds }) {
  return durationParts(seconds).map(({ value, unit }, i) => (
    <Fragment key={unit}>{i > 0 && ' '}{value}<em> {unit}</em></Fragment>
  ))
}

const spoken = (seconds) => durationParts(seconds).map(({ value, unit }) => `${value} ${unit}`).join(' ')

export default function TimeStats() {
  const { state, today } = useProgress()
  const time = timeStats(state, today)
  const tiles = [
    ['today', time.today],
    ['this week', time.weekTotal],
    ['in total', time.total],
    ['per day practiced', time.average],
  ]
  return (
    <section className="panel" aria-label="Practice time">
      <h2>Practice time</h2>
      <div className="stats four">
        {tiles.map(([label, seconds]) => (
          <div className="stat" key={label}><b><Duration seconds={seconds} /></b><span>{label}</span></div>
        ))}
      </div>
      {time.weekTotal > 0 && <WeekChart week={time.week} today={today} />}
    </section>
  )
}

const BAR_ROOM = 72 /* px, leaving space for the number on top */

function WeekChart({ week, today }) {
  const longest = Math.max(...week.map((day) => day.seconds))
  return (
    <>
      <p className="charttitle">Minutes each day this week</p>
      <ul className="weekchart">
        {week.map(({ date, seconds }) => (
          <li key={date}>
            <span className="hidden">{weekday(date, 'long')}: {spoken(seconds)}</span>
            <div className="plot" aria-hidden="true">
              {seconds > 0 && (
                <>
                  <b>{seconds < 60 ? '<1' : Math.round(seconds / 60)}</b>
                  <div className="bar" style={{ height: (seconds / longest) * BAR_ROOM }} />
                </>
              )}
            </div>
            <span className={date === today ? 'day now' : 'day'} aria-hidden="true">{weekday(date, 'short')}</span>
          </li>
        ))}
      </ul>
    </>
  )
}
