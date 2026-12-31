import { describe, expect, test } from 'vitest'
import { DECKS } from '../data/decks.js'
import { addDays } from './dates.js'
import { dayTotals, freshState, mergeChange, overallAccuracy } from './progress.js'
import {
  ROUND_CAP, answerCard, dailyCards, dailyRound, isFinished, repeatRound, reshuffle, setRound, summarize,
} from './rounds.js'
import { findCard } from './schedule.js'

const TODAY = '2026-12-30'
const TOMORROW = '2026-12-31'
const ids = (round) => round.items.map((item) => item.id)
const setIds = (week) => DECKS[week - 1].cards.map((card) => card.id)

/* Play a round to the end. `knows(id, kind)` decides each answer. */
function play(state, round, knows = () => true, today = TODAY) {
  while (!isFinished(round)) {
    const item = round.items[round.position]
    const result = answerCard(state, round, knows(item.id, item.kind), today)
    state = mergeChange(state, result.change)
    round = result.round
  }
  return { state, round }
}

function stateWithReviews(count, dueDate = (i) => addDays(TODAY, -i)) {
  const cards = {}
  const decks = {}
  DECKS.flatMap((deck) => deck.cards.map((card) => ({ card, deck }))).slice(0, count).forEach(({ card, deck }, i) => {
    cards[card.id] = { level: 1, dueDate: dueDate(i), introducedDate: '2026-12-01' }
    decks[deck.week] = { introducedDate: '2026-12-01', unlockDate: '2026-12-01' }
  })
  return { ...freshState(), cards, decks }
}

describe('shuffling', () => {
  test('a repeat has the same cards, a new order, and a different first card', () => {
    let round = setRound(freshState(), TODAY, 1)
    for (let i = 0; i < 500; i++) {
      const next = repeatRound(freshState(), TODAY, round)
      expect([...ids(next)].sort()).toEqual([...ids(round)].sort())
      expect(ids(next)).not.toEqual(ids(round))
      expect(ids(next)[0]).not.toBe(ids(round).at(-1))
      round = next
    }
  })

  test('small repeats never open with the card just seen', () => {
    for (const cards of [['a', 'b'], ['a', 'b', 'c']]) {
      let previous = { items: cards.map((id) => ({ id })) }
      for (let i = 0; i < 200; i++) {
        const order = reshuffle(cards, previous)
        expect([...order].sort()).toEqual(cards)
        expect(order[0]).not.toBe(previous.items.at(-1).id)
        if (cards.length > 2) expect(order).not.toEqual(previous.items.map((item) => item.id))
        previous = { items: order.map((id) => ({ id })) }
      }
    }
    expect(reshuffle(['a'], { items: [{ id: 'a' }] })).toEqual(['a'])
  })

  test('second tries at the end do not count as part of the previous order', () => {
    const previous = { items: ['a', 'b', 'c', 'a'].map((id) => ({ id })) }
    for (let i = 0; i < 200; i++) {
      const order = reshuffle(['a', 'b', 'c'], previous)
      expect(order).not.toEqual(['a', 'b', 'c'])
      expect(order[0]).not.toBe('a')
    }
  })

  test('new cards no longer come in the fixed course order', () => {
    const orders = new Set(Array.from({ length: 20 }, () => ids(dailyRound(freshState(), TODAY)).join()))
    expect(orders.size).toBeGreaterThan(15)
  })
})

describe('daily round', () => {
  test('starts with the 12 cards of week 1', () => {
    const round = dailyRound(freshState(), TODAY)
    expect([...ids(round)].sort()).toEqual([...setIds(1)].sort())
    expect(round.items.every((item) => item.kind === 'new')).toBe(true)
  })

  test('stops at the cap and keeps the longest overdue', () => {
    const state = stateWithReviews(40)
    const round = dailyRound(state, TODAY)
    expect(round.items).toHaveLength(ROUND_CAP)
    const oldest = Object.keys(state.cards).slice(-ROUND_CAP).sort()
    expect([...ids(round)].sort()).toEqual(oldest)
    expect(dailyCards(state, TODAY).total).toBeGreaterThanOrEqual(40)
  })

  test('puts reviews before new cards', () => {
    const state = stateWithReviews(8)
    const kinds = dailyRound(state, TODAY).items.map((item) => item.kind)
    expect(kinds).toEqual([...Array(8).fill('review'), ...Array(kinds.length - 8).fill('new')])
    expect(kinds.length).toBeGreaterThan(8)
  })

  test('is empty once everything due has been answered', () => {
    const { state } = play(freshState(), dailyRound(freshState(), TODAY))
    expect(dailyRound(state, TODAY)).toBe(null)
    expect(dailyRound(state, addDays(TODAY, 2)).items).toHaveLength(12)
  })
})

describe('set and repeat rounds', () => {
  test('never bring in cards from elsewhere or unlock anything', () => {
    let state = stateWithReviews(24)
    const before = Object.keys(state.cards).sort()
    for (let i = 0; i < 5; i++) {
      const round = setRound(state, TODAY, 1)
      expect([...ids(round)].sort()).toEqual([...setIds(1)].sort())
      state = play(state, round).state
    }
    expect(Object.keys(state.cards).sort()).toEqual(before)
    expect(Object.keys(state.decks)).toEqual(['1', '2'])
  })

  test('five perfect rounds in a day move a card up only once', () => {
    let { state, round } = play(freshState(), setRound(freshState(), TODAY, 1))
    for (let i = 0; i < 4; i++) ({ state, round } = play(state, repeatRound(state, TODAY, round)))
    for (const id of setIds(1)) expect(state.cards[id]).toMatchObject({ level: 1, dueDate: addDays(TODAY, 2) })
    expect(dayTotals(state, TODAY)).toMatchObject({ rounds: 5, correct: 60, wrong: 0 })
  })

  test('a due card answered in a set round counts as its review', () => {
    const { state } = play(stateWithReviews(12, () => TODAY), setRound(stateWithReviews(12, () => TODAY), TODAY, 1))
    expect(state.cards[setIds(1)[0]]).toMatchObject({ level: 2, dueDate: addDays(TODAY, 4) })
  })
})

describe('answers and summary', () => {
  test('missed cards get exactly one second try, and the numbers add up', () => {
    const [missedTwice, recovered] = setIds(1)
    const knows = (id, kind) => (id === missedTwice ? false : id === recovered ? kind === 'again' : true)
    const { state, round } = play(freshState(), setRound(freshState(), TODAY, 1), knows)

    expect(round.items).toHaveLength(14)
    const summary = summarize(round)
    expect(summary).toMatchObject({ correct: 10, wrong: 2, recovered: 1, accuracy: 83 })
    expect(summary.results.slice(0, 2).map((r) => r.id).sort()).toEqual([missedTwice, recovered].sort())
    expect(state.cards[missedTwice]).toMatchObject({ level: 0, dueDate: TOMORROW })
    expect(state.cards[recovered]).toMatchObject({ level: 0, dueDate: TOMORROW })
    expect(dayTotals(state, TODAY)).toMatchObject({ rounds: 1, correct: 10, wrong: 2 })
    expect(overallAccuracy(state)).toBe(83)
  })

  test('saving the same answers twice changes nothing', () => {
    let state = freshState()
    let round = setRound(state, TODAY, 1)
    const changes = []
    while (!isFinished(round)) {
      const result = answerCard(state, round, changes.length !== 3, TODAY)
      changes.push(result.change)
      state = mergeChange(state, result.change)
      round = result.round
    }
    expect(mergeChange(state, changes.at(-1))).toEqual(state)
    expect(changes.reduce(mergeChange, state)).toEqual(state)
    expect(dayTotals(state, TODAY)).toMatchObject({ rounds: 1, correct: 11, wrong: 1 })
  })

  test('rounds from two devices on the same day add up', () => {
    const [a, b] = [1, 1].map((week) => play(freshState(), setRound(freshState(), TODAY, week)).state)
    expect(dayTotals(mergeChange(a, b), TODAY)).toMatchObject({ rounds: 2, correct: 24, wrong: 0 })
  })

  test('the time so far is kept with the round, and saving it again adds nothing', () => {
    let state = freshState()
    let round = setRound(state, TODAY, 1)
    for (const seconds of [5, 12, 30]) {
      const result = answerCard(state, round, true, TODAY, seconds)
      state = mergeChange(mergeChange(state, result.change), result.change)
      round = result.round
    }
    expect(round.seconds).toBe(30)
    expect(dayTotals(state, TODAY).seconds).toBe(30)
    expect(repeatRound(state, TODAY, round).seconds).toBe(0)
  })

  test('an unfinished round adds answers but not a round', () => {
    const { change } = answerCard(freshState(), setRound(freshState(), TODAY, 1), true, TODAY)
    expect(dayTotals(mergeChange(freshState(), change), TODAY)).toMatchObject({ rounds: 0, correct: 1, wrong: 0 })
  })

  test('the first answer in a set starts its 7-day clock, and later ones leave it', () => {
    const round = setRound(freshState(), TODAY, 1)
    const first = answerCard(freshState(), round, true, TODAY)
    expect(first.change.decks).toEqual({ 1: { introducedDate: TODAY } })
    const state = mergeChange(freshState(), first.change)
    expect(answerCard(state, first.round, true, TODAY).change.decks).toBeUndefined()
  })

  test('every id in a round can be looked up', () => {
    expect(ids(setRound(freshState(), TODAY, 18)).every((id) => findCard(id).deck.week === 18)).toBe(true)
  })
})
