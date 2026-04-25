import Problem from './Problem.jsx'

export default function ProblemSet({
  topic, problems, answers, revealed,
  onAnswer, onReveal, onReset, onBack,
}) {
  const mc      = problems.filter(p => p.type === 'mc')
  const correct = mc.filter(p => answers[p.id]?.correct).length
  const done    = mc.filter(p => answers[p.id] !== undefined).length

  return (
    <div className="ps-page">
      <div className="ps-topbar">
        <button className="btn-ghost" onClick={onBack}>← Topics</button>
        <div className="ps-title-group">
          <h2 style={{ color: topic.color }}>{topic.label}</h2>
          {done > 0 && (
            <span className="ps-mc-score">{correct} / {mc.length} MC correct</span>
          )}
        </div>
        <button className="btn-ghost danger" onClick={onReset}>Reset</button>
      </div>

      <div className="problems-list">
        {problems.map((p, i) => (
          <Problem
            key={p.id}
            number={i + 1}
            problem={p}
            answer={answers[p.id]}
            isRevealed={revealed.has(p.id)}
            accentColor={topic.color}
            onAnswer={(sel, ok) => onAnswer(p.id, sel, ok)}
            onReveal={() => onReveal(p.id)}
          />
        ))}
      </div>
    </div>
  )
}
