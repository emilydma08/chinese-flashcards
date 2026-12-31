import { expect, test } from 'vitest'
import { IDLE_MS, createStopwatch } from './stopwatch.js'

function setup(seconds) {
  let time = 1000
  const stopwatch = createStopwatch(seconds, () => time)
  return { stopwatch, wait: (ms) => { time += ms } }
}

test('counts only while running', () => {
  const { stopwatch, wait } = setup()
  wait(5000)
  expect(stopwatch.seconds()).toBe(0)
  stopwatch.touch()
  wait(5000)
  stopwatch.stop()
  wait(5000)
  stopwatch.stop()
  expect(stopwatch.seconds()).toBe(5)
  stopwatch.touch()
  wait(2000)
  expect(stopwatch.seconds()).toBe(7)
})

test('carries on from the time a round already had', () => {
  const { stopwatch, wait } = setup(40)
  stopwatch.touch()
  wait(3000)
  expect(stopwatch.seconds()).toBe(43)
})

test('taps do not add or lose time', () => {
  const { stopwatch, wait } = setup()
  stopwatch.touch()
  for (let i = 0; i < 100; i++) {
    wait(350)
    stopwatch.touch()
  }
  expect(stopwatch.seconds()).toBe(35)
})

test('pauses after a minute without activity, then carries on', () => {
  const { stopwatch, wait } = setup()
  stopwatch.touch()
  wait(IDLE_MS - 1)
  expect(stopwatch.isPaused()).toBe(false)
  wait(60 * 60_000)
  expect(stopwatch.isPaused()).toBe(true)
  expect(stopwatch.seconds()).toBe(60)
  stopwatch.touch()
  expect(stopwatch.isPaused()).toBe(false)
  wait(4000)
  expect(stopwatch.seconds()).toBe(64)
})
