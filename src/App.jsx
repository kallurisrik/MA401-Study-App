import { useState, useMemo } from 'react'
import { problems } from './data.js'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function App() {
  const deck    = useMemo(() => shuffle(problems), [])
  const [idx, setIdx]           = useState(0)
  const [revealed, setRevealed] = useState(false)

  const p     = deck[idx]
  const total = deck.length

  function go(delta) {
    setIdx(i => (i + delta + total) % total)
    setRevealed(false)
  }

  return (
    <div className="screen">
      <div className="counter">{idx + 1} / {total}</div>

      <div className="card">
        <span className="badge">{p.topic.replace('-', ' ')}</span>
        <p className="question">{p.question}</p>

        {p.type === 'mc' && (
          <ol className="choices" type="A">
            {p.choices.map((c, i) => (
              <li key={i} className={revealed && i === p.answer ? 'correct' : ''}>
                {c}
              </li>
            ))}
          </ol>
        )}

        {revealed && (
          <div className="solution-block">
            {p.type === 'mc' ? (
              <p className="explanation">{p.explanation}</p>
            ) : (
              <pre className="solution-text">{p.solution}</pre>
            )}
          </div>
        )}
      </div>

      <div className="controls">
        <button className="btn" onClick={() => go(-1)}>← Prev</button>
        <button
          className="btn btn-reveal"
          onClick={() => setRevealed(r => !r)}
        >
          {revealed ? 'Hide' : 'Show Solution'}
        </button>
        <button className="btn" onClick={() => go(1)}>Next →</button>
      </div>
    </div>
  )
}
