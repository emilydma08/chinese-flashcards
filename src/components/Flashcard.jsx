import { useEffect, useRef, useState } from 'react'
import { canSpeak, isJapanese, speak } from '../lib/speech.js'

const KIND_LABELS = {
  new: 'New character',
  review: 'Review',
  practice: 'Extra practice',
  again: 'Second try — you’ve got this',
}

/* Give each card its own `key` so it always starts face down. */
export default function Flashcard({ card, kind, onAnswer }) {
  const [revealed, setRevealed] = useState(false)
  const article = useRef(null)
  const lang = isJapanese(card) ? 'ja' : 'zh-Hans'

  /* The button just pressed disappears, so move focus to the card. That keeps
     keyboard and screen reader users in place. */
  useEffect(() => {
    article.current.focus({ preventScroll: true })
  }, [revealed])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return
      if (!revealed && (event.key === ' ' || event.key === 'Enter')) {
        if (event.target.closest('button, a')) return
        event.preventDefault()
        setRevealed(true)
      } else if (revealed && (event.key === '1' || event.key === '2')) {
        onAnswer(event.key === '2')
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [revealed, onAnswer])

  return (
    <article ref={article} tabIndex={-1} className={revealed ? 'card revealed' : 'card'}>
      <div className="kind">{KIND_LABELS[kind]}</div>
      <div className="bigchar" lang={lang}>{card.char}</div>
      {!revealed ? (
        <>
          <p className="prompt">What does this character mean?</p>
          <p className="hint">Picture it on a station sign. Say the meaning in your head, then check.</p>
          <div className="spacer" />
          <button className="btn primary" type="button" onClick={() => setRevealed(true)}>Show answer</button>
          <div className="keyhint">Press Space to reveal</div>
        </>
      ) : (
        <>
          <div className="answer">
            <div className="pinyin">{card.pinyin}</div>
            <div className="meaning">{card.meaning}</div>
            <div className="examples">
              {card.examples.map((example) => (
                <div className="example" key={example.zh}>
                  <span className="zh" lang={lang}>{example.zh}</span>
                  <span className="en">{example.en}</span>
                </div>
              ))}
            </div>
            {canSpeak() && (
              <button className="listen" type="button" onClick={() => speak(card)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M18.4 5.6a9 9 0 0 1 0 12.8" />
                </svg>
                Hear it
              </button>
            )}
          </div>
          <div className="spacer" />
          <div className="actions">
            <button className="btn notyet" type="button" onClick={() => onAnswer(false)}>Not yet</button>
            <button className="btn know" type="button" onClick={() => onAnswer(true)}>I know it ✓</button>
          </div>
          <div className="keyhint">Press 1 for “Not yet” · 2 for “I know it”</div>
        </>
      )}
    </article>
  )
}
