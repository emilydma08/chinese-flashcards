import { ALL_CARDS, applyAnswer, findCard, findDeck, isDue, unlocks } from './schedule.js'
import { accuracy } from './progress.js'

export const ROUND_CAP = 25

/* A round: { id, week, date, items: [{ id, kind }], position, seconds, results: { [id]: { first, second? } } }
   id is unique across devices. week is null for the daily round. kind is "new", "review", "practice" or "again" (second try). */

export function shuffle(list, random = Math.random) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/* Shuffle so that a repeat never opens with the card just seen and never keeps the
   previous order. (With two cards both can't hold, so not repeating a card wins.) */
export function reshuffle(ids, previousRound, random = Math.random) {
  const result = shuffle(ids, random)
  if (!previousRound || result.length < 2) return result
  const seen = previousRound.items.map((item) => item.id)
  if (result[0] === seen.at(-1)) {
    const other = 1 + Math.floor(random() * (result.length - 1))
    ;[result[0], result[other]] = [result[other], result[0]]
  }
  const previousOrder = [...new Set(seen)].filter((id) => ids.includes(id))
  if (result.length > 2 && result.every((id, i) => id === previousOrder[i])) {
    ;[result[1], result[2]] = [result[2], result[1]]
  }
  return result
}

function makeRound(state, today, week, ids) {
  const items = ids.map((id) => {
    const record = state.cards[id]
    return { id, kind: !record ? 'new' : isDue(record, today) ? 'review' : 'practice' }
  })
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  return { id, week, date: today, items, position: 0, seconds: 0, results: {} }
}

/* What the daily round would hold: due reviews first, longest overdue getting priority,
   then new cards from unlocked weeks, up to the cap. */
export function dailyCards(state, today, random = Math.random) {
  const weeks = new Set(unlocks(state, today).unlocked.map((deck) => deck.week))
  const ids = ALL_CARDS.filter(({ deck }) => weeks.has(deck.week)).map(({ card }) => card.id)
  const due = shuffle(ids.filter((id) => isDue(state.cards[id], today)), random)
    .sort((a, b) => state.cards[a].dueDate.localeCompare(state.cards[b].dueDate))
  const fresh = ids.filter((id) => !state.cards[id])
  const reviews = due.slice(0, ROUND_CAP)
  return { reviews, fresh: fresh.slice(0, ROUND_CAP - reviews.length), total: due.length + fresh.length }
}

export function dailyRound(state, today, previousRound, random = Math.random) {
  const { reviews, fresh } = dailyCards(state, today, random)
  if (reviews.length + fresh.length === 0) return null
  const ids = [...reshuffle(reviews, previousRound, random), ...reshuffle(fresh, previousRound, random)]
  return makeRound(state, today, null, ids)
}

export function setRound(state, today, week, previousRound, random = Math.random) {
  const ids = findDeck(week).cards.map((card) => card.id)
  return makeRound(state, today, week, reshuffle(ids, previousRound, random))
}

/* The same cards again in a new order. */
export function repeatRound(state, today, round, random = Math.random) {
  const ids = [...new Set(round.items.map((item) => item.id))]
  return makeRound(state, today, round.week, reshuffle(ids, round, random))
}

export function isFinished(round) {
  return round.position >= round.items.length
}

/* One answer: the round's next step and the change to save. `seconds` is the time spent on the round so far. */
export function answerCard(state, round, knewIt, today, seconds = 0) {
  const item = round.items[round.position]
  const firstTry = item.kind !== 'again'
  const { deck } = findCard(item.id)

  const next = {
    ...round,
    position: round.position + 1,
    seconds,
    items: firstTry && !knewIt ? [...round.items, { id: item.id, kind: 'again' }] : round.items,
    results: {
      ...round.results,
      [item.id]: firstTry ? { first: knewIt } : { ...round.results[item.id], second: knewIt },
    },
  }

  const { correct, wrong } = summarize(next)
  const change = {
    cards: { [item.id]: applyAnswer(state.cards[item.id], knewIt, today) },
    days: { [round.date]: { [round.id]: { correct, wrong, done: isFinished(next), seconds } } },
  }
  if (!state.decks[deck.week]?.introducedDate) change.decks = { [deck.week]: { introducedDate: today } }

  return { round: next, change }
}

/* Correct, wrong and accuracy are about the first try at each card. */
export function summarize(round) {
  const results = Object.entries(round.results).map(([id, result]) => ({ id, ...result }))
  const correct = results.filter((result) => result.first).length
  const wrong = results.length - correct
  const recovered = results.filter((result) => result.second).length
  return {
    correct,
    wrong,
    recovered,
    accuracy: accuracy({ correct, wrong }),
    /* missed cards first: those are the ones worth another look */
    results: results.sort((a, b) => Number(a.first) - Number(b.first)),
  }
}
