import { STATUSES, countStatuses } from '../lib/schedule.js'

/* How many cards are at each status, as one bar with the counts written out below. */
export default function StatusBar({ state, cards }) {
  const counts = countStatuses(state, cards)
  return (
    <div className="statuses">
      <div className="statusbar" aria-hidden="true">
        {STATUSES.filter(({ key }) => counts[key] > 0).map(({ key, label }) => (
          <span key={key} className={`s-${key}`} style={{ flexGrow: counts[key] }} title={`${label}: ${counts[key]}`} />
        ))}
      </div>
      <ul className="legend">
        {STATUSES.map(({ key, label }) => (
          <li key={key}>
            <i className={`dot s-${key}`} aria-hidden="true" />
            {label} <b>{counts[key]}</b>
          </li>
        ))}
      </ul>
    </div>
  )
}
