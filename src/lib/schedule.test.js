import { describe, expect, test } from 'vitest'
import { DECKS } from '../data/decks.js'
import { addDays, friendlyDate } from './dates.js'
import { freshState, mergeChange } from './progress.js'
import { ALL_CARDS, applyAnswer, countStatuses, learnAheadChange, learnedCount, statusOf, unlocks } from './schedule.js'

const TODAY = '2026-12-30'
const card = (level, dueDate) => ({ level, dueDate, introducedDate: '2026-12-01' })
const weeks = (state, today) => unlocks(state, today).unlocked.map((deck) => deck.week)

test('the course is 42 sets of 12 with no repeated ids or characters', () => {
  expect(DECKS.map((deck) => deck.week)).toEqual(Array.from({ length: 42 }, (_, i) => i + 1))
  expect(DECKS.every((deck) => deck.cards.length === 12)).toBe(true)
  expect(new Set(ALL_CARDS.map(({ card }) => card.id)).size).toBe(504)
  expect(new Set(ALL_CARDS.map(({ card }) => card.char)).size).toBe(504)
})

test('dates cross month, year and daylight-saving boundaries', () => {
  expect(addDays('2026-12-30', 2)).toBe('2027-01-01')
  expect(addDays('2027-03-13', 1)).toBe('2027-03-14')
  expect(addDays('2027-03-14', 1)).toBe('2027-03-15')
  expect(friendlyDate(addDays(TODAY, 1), TODAY)).toBe('tomorrow')
})

describe('new or due cards', () => {
  test('correct answers wait 2, 4, 7, 14, then 30 days', () => {
    let record
    let today = TODAY
    const gaps = [2, 4, 7, 14, 30, 30]
    for (const gap of gaps) {
      record = applyAnswer(record, true, today)
      expect(record.dueDate).toBe(addDays(today, gap))
      today = record.dueDate
    }
    expect(record.level).toBe(4)
  })

  test('a miss goes back to the start and returns tomorrow', () => {
    expect(applyAnswer(card(3, TODAY), false, TODAY)).toMatchObject({ level: 0, dueDate: '2026-12-31' })
    expect(applyAnswer(undefined, false, TODAY)).toMatchObject({ level: 0, dueDate: '2026-12-31' })
  })

  test('overdue cards count from today, not from the date they were due', () => {
    expect(applyAnswer(card(1, '2026-12-10'), true, TODAY)).toMatchObject({ level: 2, dueDate: '2027-01-03' })
  })
})

describe('extra practice', () => {
  test('correct answers leave the schedule alone, however many', () => {
    let record = applyAnswer(undefined, true, TODAY)
    const { level, dueDate } = record
    for (let i = 0; i < 5; i++) record = applyAnswer(record, true, TODAY)
    expect(record).toMatchObject({ level, dueDate })
  })

  test('a miss brings the card back tomorrow', () => {
    expect(applyAnswer(card(4, '2027-01-20'), false, TODAY)).toMatchObject({ level: 0, dueDate: '2026-12-31' })
  })

  test('getting it right on the second try still means tomorrow', () => {
    const missed = applyAnswer(card(2, TODAY), false, TODAY)
    expect(applyAnswer(missed, true, TODAY)).toMatchObject({ level: 0, dueDate: '2026-12-31' })
  })
})

describe('unlocking', () => {
  test('only week 1 is open at first, with no date for week 2 yet', () => {
    expect(weeks(freshState(), TODAY)).toEqual([1])
    expect(unlocks(freshState(), TODAY).next).toMatchObject({ deck: { week: 2 }, unlockDate: null })
  })

  test('the next week opens 7 days after the previous one was started', () => {
    const state = mergeChange(freshState(), { decks: { 1: { introducedDate: TODAY } } })
    expect(weeks(state, '2027-01-05')).toEqual([1])
    expect(weeks(state, '2027-01-06')).toEqual([1, 2])
  })

  test('learn ahead opens one more week each time', () => {
    let state = freshState()
    state = mergeChange(state, learnAheadChange(state, TODAY))
    expect(weeks(state, TODAY)).toEqual([1, 2])
    state = mergeChange(state, learnAheadChange(state, TODAY))
    expect(weeks(state, TODAY)).toEqual([1, 2, 3])
  })

  test('learning ahead is never pushed back by the weekly schedule', () => {
    let state = mergeChange(freshState(), learnAheadChange(freshState(), TODAY))
    state = mergeChange(state, { decks: { 1: { introducedDate: TODAY } } })
    expect(weeks(state, TODAY)).toEqual([1, 2])
  })

  test('there is nothing left to unlock after week 42', () => {
    const decks = Object.fromEntries(DECKS.map((deck) => [deck.week, { unlockDate: TODAY }]))
    const state = { ...freshState(), decks }
    expect(unlocks(state, TODAY).next).toBe(null)
    expect(learnAheadChange(state, TODAY)).toBe(null)
  })
})

test('card statuses follow the level', () => {
  expect([undefined, ...[0, 1, 2, 3, 4].map((level) => card(level, TODAY))].map((r) => statusOf(r).key)).toEqual([
    'new', 'learning', 'getting', 'getting', 'known', 'known',
  ])
  const [a, b, c] = DECKS[0].cards
  const state = { ...freshState(), cards: { [a.id]: card(0, TODAY), [b.id]: card(1, TODAY), [c.id]: card(4, TODAY) } }
  expect(countStatuses(state, DECKS[0].cards)).toEqual({ known: 1, getting: 1, learning: 1, new: 9 })
  expect(learnedCount(state)).toBe(2)
})
