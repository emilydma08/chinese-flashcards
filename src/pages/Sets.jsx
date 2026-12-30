import { Link } from 'react-router'
import { DECKS } from '../data/decks.js'
import { shortDate } from '../lib/dates.js'
import { learnedCount, statusOf, unlocks } from '../lib/schedule.js'
import StatusBar from '../components/StatusBar.jsx'
import { useProgress } from '../storage/useProgress.jsx'

export default function Sets() {
  const { state, today } = useProgress()
  const { unlocked, next } = unlocks(state, today)
  const locked = DECKS.slice(unlocked.length)

  return (
    <>
      <header className="top">
        <h1>Sets</h1>
        <p className="sub">Practice any open set as many times as you like. The cards are shuffled every round.</p>
      </header>

      {unlocked.toReversed().map((deck, index) => (
        <OpenSet key={deck.week} deck={deck} state={state} today={today} startOpen={index === 0} />
      ))}

      {locked.length > 0 && (
        <section className="panel">
          <h2>Coming up</h2>
          <ul className="locked">
            {locked.map((deck) => (
              <li key={deck.week}>
                <span>Set {deck.week} · {deck.title}</span>
                {deck === next.deck && next.unlockDate && <small>Unlocks {shortDate(next.unlockDate, today)}</small>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

function OpenSet({ deck, state, today, startOpen }) {
  return (
    <section className="panel set">
      <div className="sethead">
        <div>
          <h2>Set {deck.week} · {deck.title}</h2>
          <span>{learnedCount(state, deck.cards)} of {deck.cards.length} learned</span>
        </div>
        <Link className="learnbtn" to={`/practice/${deck.week}`} aria-label={`Practice set ${deck.week}`}>Practice</Link>
      </div>
      <StatusBar state={state} cards={deck.cards} />
      <details open={startOpen}>
        <summary>Cards</summary>
        <ul className="tiles">
          {deck.cards.map((card) => {
            const record = state.cards[card.id]
            const status = statusOf(record)
            return (
              <li key={card.id}>
                <span className="zh" lang="zh-Hans">{card.char}</span>
                <span className="mean">{card.meaning}</span>
                <small><i className={`dot s-${status.key}`} aria-hidden="true" />{status.label}</small>
                {record && <small>Review {shortDate(record.dueDate, today)}</small>}
              </li>
            )
          })}
        </ul>
      </details>
    </section>
  )
}
