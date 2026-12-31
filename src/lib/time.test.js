import { expect, test } from 'vitest'
import { clockText, durationParts, weekOf } from './dates.js'
import { freshState, timeStats } from './progress.js'

const round = (seconds) => ({ correct: 1, wrong: 0, done: true, seconds })
const text = (seconds) => durationParts(seconds).map(({ value, unit }) => `${value} ${unit}`).join(' ')

test('weeks run Monday to Sunday, also across a new year', () => {
  const week = weekOf('2026-12-31')
  expect(week).toHaveLength(7)
  expect([week[0], week[6]]).toEqual(['2026-12-28', '2027-01-03'])
  expect(weekOf('2026-12-28')).toEqual(week)
  expect(weekOf('2027-01-03')).toEqual(week)
  expect(weekOf('2027-01-04')[0]).toBe('2027-01-04')
})

test('today, this week, total and daily average', () => {
  const state = {
    ...freshState(),
    days: {
      '2026-12-20': { a: round(600) },
      '2026-12-27': { b: round(300) }, /* Sunday, so last week */
      '2026-12-28': { c: round(60), d: round(120) },
      '2026-12-29': { e: { correct: 3, wrong: 1, done: true } }, /* before time was tracked */
      '2026-12-31': { f: round(90) },
    },
  }
  const time = timeStats(state, '2026-12-31')
  expect(time).toMatchObject({ today: 90, weekTotal: 270, total: 1170 })
  expect(time.average).toBe(Math.round(1170 / 4))
  expect(time.week.map((day) => day.seconds)).toEqual([180, 0, 0, 90, 0, 0, 0])
})

test('no practice yet', () => {
  expect(timeStats(freshState(), '2026-12-31')).toMatchObject({ today: 0, weekTotal: 0, total: 0, average: 0 })
})

test('how times are written', () => {
  expect([0, 45, 60, 100, 3570, 3600, 4500, 36_000].map(text)).toEqual([
    '0 min', '45 sec', '1 min', '2 min', '1 hr', '1 hr', '1 hr 15 min', '10 hr',
  ])
  expect([0, 9, 84, 600, 3723].map(clockText)).toEqual(['0:00', '0:09', '1:24', '10:00', '1:02:03'])
})
