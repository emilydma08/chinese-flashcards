import { canSpeak, speak } from '../lib/speech.js'
import SpeakerIcon from './SpeakerIcon.jsx'

/* A phrase with its reading and meaning. Tapping it says it out loud.
   A card can mix Chinese and Japanese phrases, so each phrase says which it is. */
export default function Example({ example }) {
  const japanese = Boolean(example.romaji)
  const content = (
    <>
      <span className="phrase">
        <span className="zh" lang={japanese ? 'ja' : 'zh-Hans'}>{example.zh}</span>
        <span className="reading">{example.romaji ?? example.pinyin}</span>
      </span>
      <span className="en">{example.en}</span>
    </>
  )
  if (!canSpeak()) return <div className="example">{content}</div>
  return (
    <button className="example" type="button" onClick={() => speak(example.zh, japanese)}>
      {content}
      <SpeakerIcon />
      <span className="hidden">Hear it</span>
    </button>
  )
}
