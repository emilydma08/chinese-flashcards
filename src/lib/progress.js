import { weekOf } from './dates.js'

/* The saved progress, and the only way it changes.

   cards:    { [cardId]: { level, dueDate, introducedDate, lastReviewedDate } }
   decks:    { [week]: { introducedDate?, unlockDate?, learnedAhead? } }
   days:     { [date]: { [roundId]: { correct, wrong, done, seconds } } }
   settings: { dailyGoal }

   A "change" holds just the parts to update, in the same shape. It always carries final
   values, never "add one": a phone that loses signal may send the same change twice, and
   that must not count a round twice. Giving each round its own id also lets two devices
   practice offline and still add up. */

export const DEFAULT_GOAL = 3
export const MAX_GOAL = 20

export function freshState() {
  return { cards: {}, decks: {}, days: {}, settings: { dailyGoal: DEFAULT_GOAL } }
}

const asObject = (value) => (value && typeof value === 'object' ? value : {})

export function normalizeState(saved) {
  const data = asObject(saved)
  return {
    cards: asObject(data.cards),
    decks: asObject(data.decks),
    days: asObject(data.days),
    settings: { ...freshState().settings, ...asObject(data.settings) },
  }
}

function sumRounds(rounds) {
  const total = { rounds: 0, correct: 0, wrong: 0, seconds: 0 }
  for (const round of rounds) {
    total.rounds += round.done ? 1 : 0
    total.correct += round.correct
    total.wrong += round.wrong
    total.seconds += round.seconds ?? 0 /* rounds from before time was tracked have none */
  }
  return total
}

export function dayTotals(state, date) {
  return sumRounds(Object.values(state.days[date] ?? {}))
}

/* Seconds spent on cards. The average is per day practiced, not per calendar day. */
export function timeStats(state, today) {
  const secondsOn = (date) => dayTotals(state, date).seconds
  const sum = (list) => list.reduce((total, n) => total + n, 0)
  const practiced = Object.keys(state.days).map(secondsOn).filter((seconds) => seconds > 0)
  const week = weekOf(today).map((date) => ({ date, seconds: secondsOn(date) }))
  const total = sum(practiced)
  return {
    today: secondsOn(today),
    week,
    weekTotal: sum(week.map((day) => day.seconds)),
    total,
    average: practiced.length ? Math.round(total / practiced.length) : 0,
  }
}

function mergeRecords(current, updates = {}) {
  const merged = { ...current }
  for (const [key, value] of Object.entries(updates)) merged[key] = { ...merged[key], ...value }
  return merged
}

export function mergeChange(state, change) {
  return {
    cards: mergeRecords(state.cards, change.cards),
    decks: mergeRecords(state.decks, change.decks),
    days: mergeRecords(state.days, change.days),
    settings: { ...state.settings, ...change.settings },
  }
}

export function hasProgress(state) {
  return Object.keys(state.cards).length > 0 || Object.keys(state.days).length > 0
}

export function accuracy({ correct, wrong }) {
  const total = correct + wrong
  return total ? Math.round((correct / total) * 100) : null
}

export function overallAccuracy(state) {
  return accuracy(sumRounds(Object.values(state.days).flatMap((rounds) => Object.values(rounds))))
}
