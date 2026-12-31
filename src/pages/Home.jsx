import { Link } from 'react-router'
import Goal from '../components/Goal.jsx'
import StatusBar from '../components/StatusBar.jsx'
import TimeStats from '../components/TimeStats.jsx'
import { shortDate } from '../lib/dates.js'
import { overallAccuracy } from '../lib/progress.js'
import { dailyCards, isFinished } from '../lib/rounds.js'
import { ALL_CARDS, learnAheadChange, learnedCount, unlocks } from '../lib/schedule.js'
import { DECKS } from '../data/decks.js'
import { loadRound } from '../storage/savedRounds.js'
import { useProgress } from '../storage/useProgress.jsx'

const CARDS = ALL_CARDS.map(({ card }) => card)

export default function Home() {
  const { state, today, store } = useProgress()
  const { unlocked, next } = unlocks(state, today)
  const current = unlocked.at(-1)
  const { reviews, fresh, total } = dailyCards(state, today)
  const saved = loadRound(null, today)
  const unfinished = saved && !isFinished(saved)
  const accuracy = overallAccuracy(state)

  let start = { to: '/practice', label: 'Start today’s round', detail: `${reviews.length} to review · ${fresh.length} new` }
  if (unfinished) {
    start = { to: '/practice', label: 'Continue your round', detail: `Card ${saved.position + 1} of ${saved.items.length}` }
  } else if (total === 0) {
    start = { to: '/sets', label: 'Practice a set', detail: 'Today’s cards are done · extra rounds any time' }
  }

  return (
    <>
      <header className="top">
        <h1>Read the signs,<br />one character at a time</h1>
        <p className="sub">
          504 characters you’ll see on signs in China and Japan, in 42 sets of 12. The only goal is to see
          a character and know what it means.
        </p>
      </header>

      <Link className="btn primary start" to={start.to}>
        {start.label}
        <small>{start.detail}</small>
      </Link>

      <Goal />

      <section className="panel" aria-label="Overall progress">
        <h2>Overall progress</h2>
        <div className="stats four">
          <div className="stat"><b>{learnedCount(state)}<em> / {CARDS.length}</em></b><span>characters learned</span></div>
          <div className="stat"><b>{accuracy === null ? '—' : `${accuracy}%`}</b><span>accuracy so far</span></div>
          <div className="stat"><b>{current.week}<em> of {DECKS.length}</em></b><span>current set</span></div>
          <div className="stat">
            <b>{!next ? 'All open' : next.unlockDate ? shortDate(next.unlockDate, today) : '—'}</b>
            <span>{next && !next.unlockDate ? `set ${next.deck.week}: 7 days after you start set ${current.week}` : 'next set unlocks'}</span>
          </div>
        </div>
        <StatusBar state={state} cards={CARDS} />
      </section>

      <TimeStats />

      {next && (
        <section className="pacebar" aria-label="Learn ahead">
          <div className="pacetext">
            <strong>Up next: set {next.deck.week} · {next.deck.title}</strong>
            <span>Want its 12 characters today? No need to wait.</span>
          </div>
          <button className="learnbtn" type="button" onClick={() => store.apply(learnAheadChange(state, today))}>
            Learn ahead
          </button>
        </section>
      )}

      <details className="how">
        <summary>How it works</summary>
        <div className="howbody">
          <p>Each character climbs a ladder. The better you know it, the longer it waits before coming back.</p>
          <div className="ladder">
            <div className="rung"><span>Missed it (“Not yet”)</span><b>back tomorrow</b></div>
            <div className="rung"><span>Knew it once</span><b>in 2 days</b></div>
            <div className="rung"><span>Knew it twice</span><b>in 4 days</b></div>
            <div className="rung"><span>Knew it 3 times</span><b>in 7 days</b></div>
            <div className="rung"><span>Knew it 4 times</span><b>in 14 days</b></div>
            <div className="rung"><span>After that</span><b>monthly spot-check</b></div>
          </div>
          <p><strong>Daily rounds</strong> bring back the cards that are due, then add new ones, up to 25 at a time. Anything extra waits for the next round.</p>
          <p><strong>Extra rounds</strong> repeat cards you already have, as often as you like. A miss brings the card back tomorrow. A correct answer counts in your stats but doesn’t move the card up, so drilling a set five times in one day won’t make it disappear for a month.</p>
          <p><strong>Practice time</strong> only counts while a card is on screen. The clock pauses when you leave the page, or after a minute without a tap or key press.</p>
          <p><strong>New sets</strong> open 7 days after you start the one before, or right away with <strong>Learn ahead</strong>. One set a week reaches about 264 characters by June. 300 is a great result, and finishing all 504 is never required.</p>
          <p><strong>Sets 1–23</strong> are the core course: food, shops, directions, numbers, getting around, hotels, and the Japanese forms. <strong>Sets 24–42</strong> are extras.</p>
        </div>
      </details>

      <p className="foot">Tip: say the meaning out loud before you tap “Show answer.” That little effort is what makes it stick.</p>
    </>
  )
}
