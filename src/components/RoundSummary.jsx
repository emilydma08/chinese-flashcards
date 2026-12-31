import { Link } from 'react-router'
import { clockText, shortDate } from '../lib/dates.js'
import { dailyCards, summarize } from '../lib/rounds.js'
import { findCard, statusOf, unlocks } from '../lib/schedule.js'
import { useProgress } from '../storage/useProgress.jsx'
import Goal from './Goal.jsx'

function outcome({ first, second }) {
  if (first) return { text: 'Correct', className: 'good' }
  return second ? { text: 'Right on 2nd try', className: 'again' } : { text: 'Missed', className: 'missed' }
}

export default function RoundSummary({ round, onRepeat, onDaily, onLearnAhead }) {
  const { state, today } = useProgress()
  const { correct, wrong, recovered, accuracy, results } = summarize(round)
  const waiting = dailyCards(state, today).total
  const { next } = unlocks(state, today)

  return (
    <>
      <section className="card done">
        <h1>Round complete</h1>
        <div className="stats four">
          <div className="stat"><b>{correct}</b><span>correct</span></div>
          <div className="stat"><b>{wrong}</b><span>wrong</span></div>
          <div className="stat"><b>{accuracy}%</b><span>accuracy</span></div>
          <div className="stat"><b>{clockText(round.seconds)}</b><span>time</span></div>
        </div>
        <p>
          Correct and wrong are counted on your first try at each card.
          {recovered > 0 && ` You got ${recovered} of the ${wrong} missed right on the second try.`}
        </p>
        <div className="doneactions">
          <button className="btn primary" type="button" onClick={onRepeat}>
            Practice these again
            <small>{results.length === 1 ? 'Same card' : `Same ${results.length} cards in a new order`}</small>
          </button>
          {waiting > 0 && (
            <button className="btn" type="button" onClick={onDaily}>
              Continue daily cards
              <small>{waiting} ready now</small>
            </button>
          )}
          <Link className="btn" to="/sets">Choose a set</Link>
          {next && (
            <button className="btn aheadsoft" type="button" onClick={onLearnAhead}>
              Learn ahead
              <small>Unlock set {next.deck.week} · {next.deck.title}</small>
            </button>
          )}
        </div>
      </section>

      <Goal />

      <section className="panel">
        <h2>Cards in this round</h2>
        <ul className="results">
          {results.map((result) => {
            const { card } = findCard(result.id)
            const record = state.cards[result.id]
            const status = statusOf(record)
            const { text, className } = outcome(result)
            return (
              <li key={result.id}>
                <span className="zh" lang="zh-Hans">{card.char}</span>
                <span className="what">
                  <b>{card.meaning}</b>
                  <small>
                    <i className={`dot s-${status.key}`} aria-hidden="true" />
                    {status.label}
                    {record && ` · review ${shortDate(record.dueDate, today)}`}
                  </small>
                </span>
                <span className={`tag ${className}`}>{text}</span>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
