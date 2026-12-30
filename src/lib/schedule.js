import { DECKS } from '../data/decks.js'
import { addDays } from './dates.js'

/* Days until the next review after a correct answer, by the level just reached. */
const DAYS_AT_LEVEL = [1, 2, 4, 7, 14]
const TOP_LEVEL = 4
const MONTHLY = 30

export const ALL_CARDS = DECKS.flatMap((deck) => deck.cards.map((card) => ({ card, deck })))
const CARD_INDEX = new Map(ALL_CARDS.map((entry) => [entry.card.id, entry]))

export function findCard(id) {
  return CARD_INDEX.get(id)
}

export function findDeck(week) {
  return DECKS.find((deck) => deck.week === week)
}

/* ---------- unlocking ----------
   Week 1 is open from the start. Each later week opens 7 days after the previous
   week was started, or sooner if "Learn ahead" stored an earlier date. */
export function unlocks(state, today) {
  const unlocked = []
  for (const [index, deck] of DECKS.entries()) {
    const unlockDate = index === 0 ? today : unlockDateFor(state, deck, DECKS[index - 1])
    if (!unlockDate || unlockDate > today) return { unlocked, next: { deck, unlockDate } }
    unlocked.push(deck)
  }
  return { unlocked, next: null }
}

function unlockDateFor(state, deck, previousDeck) {
  const started = state.decks[previousDeck.week]?.introducedDate
  const dates = [state.decks[deck.week]?.unlockDate, started && addDays(started, 7)]
  return dates.filter(Boolean).sort()[0] ?? null
}

export function learnAheadChange(state, today) {
  const { next } = unlocks(state, today)
  return next && { decks: { [next.deck.week]: { unlockDate: today, learnedAhead: true } } }
}

/* ---------- reviews ---------- */
export function isDue(record, today) {
  return Boolean(record) && record.dueDate <= today
}

/* Only a new or due card can move up. Anything else is extra practice: a correct
   answer leaves the schedule alone. A miss always sends the card back to the start.
   Because every real review moves the due date past today, second tries in the same
   round count as extra practice too. */
export function applyAnswer(record, knewIt, today) {
  const current = record ?? { level: 0, dueDate: today, introducedDate: today }
  const reviewed = { ...current, lastReviewedDate: today }
  if (!knewIt) return { ...reviewed, level: 0, dueDate: addDays(today, 1) }
  if (current.dueDate > today) return reviewed
  if (current.level >= TOP_LEVEL) return { ...reviewed, level: TOP_LEVEL, dueDate: addDays(today, MONTHLY) }
  const level = current.level + 1
  return { ...reviewed, level, dueDate: addDays(today, DAYS_AT_LEVEL[level]) }
}

/* ---------- status ---------- */
export const STATUSES = [
  { key: 'known', label: 'Known well' },
  { key: 'getting', label: 'Getting there' },
  { key: 'learning', label: 'Learning' },
  { key: 'new', label: 'Not started' },
]

export function statusOf(record) {
  const key = !record ? 'new' : record.level === 0 ? 'learning' : record.level <= 2 ? 'getting' : 'known'
  return STATUSES.find((status) => status.key === key)
}

export function countStatuses(state, cards) {
  const counts = { known: 0, getting: 0, learning: 0, new: 0 }
  for (const card of cards) counts[statusOf(state.cards[card.id]).key] += 1
  return counts
}

/* "Learned" means the latest real answer was correct. */
export function learnedCount(state, cards = ALL_CARDS.map((entry) => entry.card)) {
  return cards.filter((card) => (state.cards[card.id]?.level ?? 0) >= 1).length
}

export function dueCount(state, today) {
  return Object.values(state.cards).filter((record) => isDue(record, today)).length
}

export function nextReviewDate(state) {
  return Object.values(state.cards).map((record) => record.dueDate).sort()[0] ?? null
}
