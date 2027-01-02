export function isJapanese(card) {
  return card.pinyin.includes('(Japanese)')
}

export function canSpeak() {
  return 'speechSynthesis' in window
}

/* Say a character or phrase with the device's own voice. */
export function speak(text, japanese = false) {
  if (!canSpeak()) return
  const language = japanese ? 'ja' : 'zh'
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = japanese ? 'ja-JP' : 'zh-CN'
  utterance.rate = 0.8
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith(language))
  /* Prefer the exact region, so mainland Mandarin wins over Cantonese (zh-HK). */
  const voice = voices.find((v) => v.lang.replace('_', '-') === utterance.lang) ?? voices[0]
  if (voice) utterance.voice = voice
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}
