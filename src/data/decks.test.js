import { expect, test } from 'vitest'
import { DECKS } from './decks.js'

const examples = DECKS.flatMap((deck) => deck.cards.flatMap((card) => card.examples))

test('every example has one reading: pinyin for Chinese, romaji for Japanese', () => {
  for (const { zh, pinyin, romaji } of examples) {
    expect(Boolean(pinyin) !== Boolean(romaji), zh).toBe(true)
  }
})

test('pinyin has one syllable per character', () => {
  for (const { zh, pinyin } of examples) {
    if (pinyin) expect(pinyin.split(' '), zh).toHaveLength([...zh].length)
  }
})

test('a phrase reads the same on every card', () => {
  const readings = new Map()
  for (const { zh, pinyin, romaji } of examples) {
    expect(readings.get(zh) ?? pinyin ?? romaji, zh).toBe(pinyin ?? romaji)
    readings.set(zh, pinyin ?? romaji)
  }
})
