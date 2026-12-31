import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import Flashcard from '../components/Flashcard.jsx'
import RoundClock from '../components/RoundClock.jsx'
import RoundSummary from '../components/RoundSummary.jsx'
import Track from '../components/Track.jsx'
import { friendlyDate } from '../lib/dates.js'
import { answerCard, dailyCards, dailyRound, isFinished, repeatRound, setRound as buildSetRound } from '../lib/rounds.js'
import { findCard, findDeck, learnAheadChange, nextReviewDate, unlocks } from '../lib/schedule.js'
import { createStopwatch } from '../lib/stopwatch.js'
import { loadRound, saveRound, saveSeconds, unfinishedRound } from '../storage/savedRounds.js'
import { useProgress } from '../storage/useProgress.jsx'

/* /practice is the daily round, /practice/3 is set 3. */
export default function Practice() {
  const { week } = useParams()
  const { state, today } = useProgress()
  if (week === undefined) return <Rounds key="daily" deck={null} />

  const deck = findDeck(Number(week))
  if (!deck || !unlocks(state, today).unlocked.includes(deck)) {
    return (
      <section className="card done">
        <h1>This set isn’t open yet</h1>
        <div className="doneactions"><Link className="btn primary" to="/sets">See your sets</Link></div>
      </section>
    )
  }
  return <Rounds key={deck.week} deck={deck} />
}

function Rounds({ deck }) {
  const { state, today, store } = useProgress()
  const navigate = useNavigate()
  const week = deck ? deck.week : null

  const newRound = (from) => {
    const previous = loadRound(week, today)
    return deck ? buildSetRound(from, today, week, previous) : dailyRound(from, today, previous)
  }
  const [round, setRound] = useState(() => unfinishedRound(week, today) ?? newRound(state))

  useEffect(() => {
    if (round) saveRound(round)
  }, [round])

  const onAnswer = useCallback((knewIt, seconds) => {
    const result = answerCard(state, round, knewIt, today, seconds)
    store.apply(result.change)
    setRound(result.round)
  }, [state, round, today, store])

  function show(next) {
    setRound(next)
    window.scrollTo(0, 0)
  }

  function startDaily(from = state) {
    if (deck) navigate('/practice')
    else show(newRound(from))
  }

  function learnAhead() {
    startDaily(store.apply(learnAheadChange(state, today)))
  }

  if (!round) return <NothingDue onStart={() => startDaily()} onLearnAhead={learnAhead} />

  if (isFinished(round)) {
    return (
      <RoundSummary
        round={round}
        onRepeat={() => show(repeatRound(state, today, round))}
        onDaily={() => startDaily()}
        onLearnAhead={learnAhead}
      />
    )
  }

  return <ActiveRound key={round.id} round={round} deck={deck} onAnswer={onAnswer} />
}

/* Give each round its own `key` so its clock starts from that round's time. */
function ActiveRound({ round, deck, onAnswer }) {
  const [stopwatch] = useState(() => createStopwatch(round.seconds))
  const answer = useCallback((knewIt) => onAnswer(knewIt, stopwatch.seconds()), [onAnswer, stopwatch])
  const saveTime = useCallback((seconds) => saveSeconds(round.week, round.id, seconds), [round.week, round.id])

  const item = round.items[round.position]
  return (
    <>
      <div className="roundbar">
        <div className="panelrow">
          <strong>{deck ? `Set ${deck.week} · ${deck.title}` : 'Daily round'}</strong>
          <span>{round.position + 1} of {round.items.length}</span>
          <RoundClock stopwatch={stopwatch} onStop={saveTime} />
        </div>
        <Track value={round.position} max={round.items.length} label="Round progress" />
      </div>
      <Flashcard key={round.position} card={findCard(item.id).card} kind={item.kind} onAnswer={answer} />
    </>
  )
}

function NothingDue({ onStart, onLearnAhead }) {
  const { state, today } = useProgress()
  const waiting = dailyCards(state, today).total
  const { next } = unlocks(state, today)
  const review = nextReviewDate(state)

  if (waiting > 0) {
    return (
      <section className="card done">
        <h1>{waiting} {waiting === 1 ? 'card is' : 'cards are'} ready</h1>
        <div className="doneactions"><button className="btn primary" type="button" onClick={onStart}>Start a round</button></div>
      </section>
    )
  }
  return (
    <section className="card done">
      <h1>All caught up</h1>
      <p>
        No reviews or new characters are waiting.
        {review && ` Your next review is ${friendlyDate(review, today)}.`} You can still practice any set as often as you like.
      </p>
      <div className="doneactions">
        <Link className="btn primary" to="/sets">Choose a set to practice</Link>
        {next && (
          <button className="btn aheadsoft" type="button" onClick={onLearnAhead}>
            Learn ahead
            <small>Unlock set {next.deck.week} · {next.deck.title}</small>
          </button>
        )}
      </div>
    </section>
  )
}
