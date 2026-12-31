import { isFinished } from '../lib/rounds.js'
import { findCard } from '../lib/schedule.js'
import { STORAGE_KEY } from './localStore.js'

/* Rounds in progress, kept on this device so a refresh or a visit to another page
   doesn't lose your place. One slot for the daily round and one per set. */
const ROUNDS_KEY = `${STORAGE_KEY}-rounds`
const slot = (week) => (week === null ? 'daily' : String(week))

function readRounds() {
  try {
    return JSON.parse(localStorage.getItem(ROUNDS_KEY)) ?? {}
  } catch {
    return {}
  }
}

/* Today's round for this slot, finished or not. A finished one is still useful:
   the next shuffle avoids repeating its order. */
export function loadRound(week, today) {
  const round = readRounds()[slot(week)]
  if (!round || round.date !== today) return null
  return round.items.every((item) => findCard(item.id)) ? round : null
}

export function unfinishedRound(week, today) {
  const round = loadRound(week, today)
  return round && !isFinished(round) ? round : null
}

export function saveRound(round) {
  const rounds = Object.fromEntries(Object.entries(readRounds()).filter(([, r]) => r.date === round.date))
  rounds[slot(round.week)] = round
  writeRounds(rounds)
}

/* Time spent on a card that isn't answered yet, so leaving and coming back keeps it. */
export function saveSeconds(week, roundId, seconds) {
  const rounds = readRounds()
  const round = rounds[slot(week)]
  if (round?.id !== roundId) return
  round.seconds = seconds
  writeRounds(rounds)
}

function writeRounds(rounds) {
  try {
    localStorage.setItem(ROUNDS_KEY, JSON.stringify(rounds))
  } catch {
    /* Storage full or blocked: the round still works, it just can't be resumed. */
  }
}

export function clearRounds() {
  localStorage.removeItem(ROUNDS_KEY)
}
