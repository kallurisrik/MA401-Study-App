export default function Problem({ number, problem, answer, isRevealed, accentColor, onAnswer, onReveal }) {
  if (problem.type === 'mc') {
    return <MCProblem number={number} problem={problem} answer={answer} accentColor={accentColor} onAnswer={onAnswer} />
  }
  return <ShowAnswerProblem number={number} problem={problem} isRevealed={isRevealed} accentColor={accentColor} onReveal={onReveal} />
}

function MCProblem({ number, problem, answer, accentColor, onAnswer }) {
  const answered = answer !== undefined

  let statusClass = ''
  if (answered) statusClass = answer.correct ? 'card-correct' : 'card-wrong'

  return (
    <div className={`problem-card ${statusClass}`} style={{ '--ac': accentColor }}>
      <div className="card-header">
        <span className="card-num" style={{ background: accentColor }}>Q{number}</span>
        <span className="card-tag">Multiple Choice</span>
        {answered && (
          <span className={`card-badge ${answer.correct ? 'badge-ok' : 'badge-no'}`}>
            {answer.correct ? 'Correct' : 'Incorrect'}
          </span>
        )}
      </div>

      <p className="card-question">{problem.question}</p>

      <div className="choices">
        {problem.choices.map((choice, i) => {
          let cls = 'choice'
          if (answered) {
            if (i === problem.answer)       cls += ' choice-correct'
            else if (i === answer.selected) cls += ' choice-wrong'
          }
          return (
            <button
              key={i}
              className={cls}
              disabled={answered}
              onClick={() => onAnswer(i, i === problem.answer)}
            >
              <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
              <span>{choice}</span>
            </button>
          )
        })}
      </div>

      {answered && (
        <div className="explanation">
          <strong>Explanation:</strong> {problem.explanation}
        </div>
      )}
    </div>
  )
}

function ShowAnswerProblem({ number, problem, isRevealed, accentColor, onReveal }) {
  return (
    <div className={`problem-card ${isRevealed ? 'card-revealed' : ''}`} style={{ '--ac': accentColor }}>
      <div className="card-header">
        <span className="card-num" style={{ background: accentColor }}>Q{number}</span>
        <span className="card-tag">Free Response</span>
        {isRevealed && <span className="card-badge badge-revealed">Reviewed</span>}
      </div>

      <pre className="card-question card-pre">{problem.question}</pre>

      {!isRevealed ? (
        <button className="reveal-btn" style={{ '--ac': accentColor }} onClick={onReveal}>
          Show Solution
        </button>
      ) : (
        <div className="solution-block">
          <div className="solution-label">Solution</div>
          <pre className="solution-text">{problem.solution}</pre>
        </div>
      )}
    </div>
  )
}
