import { useMemo, useState } from 'react'
import { techById, topics, type TechId } from '../content'
import type { Block } from '../content'
import { BlockView, CodeBlock } from './Blocks'
import { logActivity } from '../userdata'

type Question = {
  id: string
  tech: TechId
  topic: string
  topicTitle: string
  section: string
  title: string
  code: string
  lang: string
  outputs: string[]
  explanation: Block[]
}

const OUTPUT_LINE = /^\s*(?:\/\/|#|--) Output: (.*)$/

const QUESTIONS: Question[] = topics.flatMap((t) =>
  t.sections.flatMap((s) => {
    if (s.kind !== 'quiz') return []
    const first = s.blocks.find((b) => b.type === 'code')
    if (!first || first.type !== 'code') return []
    const outputs: string[] = []
    const code = first.code
      .split('\n')
      .filter((line) => {
        const m = line.match(OUTPUT_LINE)
        if (m) outputs.push(m[1])
        return !m
      })
      .join('\n')
      .trimEnd()
    if (!outputs.length) return []
    return [
      {
        id: `${t.slug}#${s.id}`,
        tech: t.tech,
        topic: t.slug,
        topicTitle: t.title,
        section: s.id,
        title: s.title.replace(/^\d+\.\s*/, ''),
        code,
        lang: first.lang,
        outputs,
        explanation: s.blocks.filter((b) => b.type !== 'code'),
      },
    ]
  }),
)

const QUIZ_TECHS = [...new Set(QUESTIONS.map((q) => q.tech))]
const BEST_KEY = 'fig-output-best'

function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

export function OutputQuiz() {
  const [chosen, setChosen] = useState<TechId[]>(QUIZ_TECHS)
  const [count, setCount] = useState(10)
  const [round, setRound] = useState<Question[] | null>(null)
  const [index, setIndex] = useState(0)
  const [guess, setGuess] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [results, setResults] = useState<{ q: Question; right: boolean; guess: string }[]>([])
  const [best, setBest] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY) ?? 0)
    } catch {
      return 0
    }
  })
  const pool = useMemo(() => QUESTIONS.filter((q) => chosen.includes(q.tech)), [chosen])

  const start = () => {
    setRound(shuffle(pool).slice(0, count >= pool.length ? pool.length : count))
    setIndex(0)
    setGuess('')
    setRevealed(false)
    setResults([])
    window.scrollTo(0, 0)
  }

  const answer = (right: boolean) => {
    const q = round![index]
    const next = [...results, { q, right, guess }]
    setResults(next)
    logActivity(1)
    setGuess('')
    setRevealed(false)
    if (index + 1 < round!.length) setIndex(index + 1)
    else {
      const pct = Math.round((next.filter((r) => r.right).length / next.length) * 100)
      if (pct > best) {
        setBest(pct)
        try {
          localStorage.setItem(BEST_KEY, String(pct))
        } catch {
          /* ignore */
        }
      }
      setIndex(index + 1)
    }
    window.scrollTo(0, 0)
  }

  // ---------- setup ----------
  if (!round)
    return (
      <div className="fc oq">
        <header className="fc__head">
          <p className="fc__eyebrow">Predict the output</p>
          <h1>"What's the output?" quiz</h1>
          <p className="fc__lede">
            {QUESTIONS.length} output questions from the guide, mixed together: event loop, closures, hoisting, this, React renders and Python tricks. Read
            the code, decide what it prints, then check and score yourself.
          </p>
        </header>
        <section className="fc-section">
          <h2>Techs</h2>
          <ul className="mi-chips">
            {QUIZ_TECHS.map((id) => {
              const on = chosen.includes(id)
              const n = QUESTIONS.filter((q) => q.tech === id).length
              return (
                <li key={id}>
                  <button
                    className={`mi-chip ${on ? 'mi-chip--on' : ''}`}
                    aria-pressed={on}
                    onClick={() => {
                      const next = on ? chosen.filter((x) => x !== id) : [...chosen, id]
                      if (next.length) setChosen(next)
                    }}
                  >
                    {techById(id).name} ({n})
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
        <section className="fc-section mi-options">
          <label>
            Questions
            <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
              {[5, 10, 20, 999].map((n) => (
                <option key={n} value={n}>
                  {n === 999 ? `All (${pool.length})` : n}
                </option>
              ))}
            </select>
          </label>
          {best > 0 && <span className="fc-keys">Your best score: {best}%</span>}
        </section>
        <button className="btn btn--primary fc-start mi-start" onClick={start}>
          Start quiz
        </button>
      </div>
    )

  // ---------- results ----------
  if (index >= round.length) {
    const right = results.filter((r) => r.right).length
    const pct = Math.round((right / results.length) * 100)
    return (
      <div className="mi-results">
        <p className="fc__eyebrow">Quiz finished</p>
        <h1>
          {pct}% <span className="mi-results__sub">({right} of {results.length})</span>
        </h1>
        <p className="fc__lede">{pct >= 80 ? 'Excellent. These tricks are clear to you.' : pct >= 50 ? 'Good. Revise the ones you missed.' : 'Read the explanations of the ones you missed, then try again.'}</p>
        <div className="mi-results__actions">
          <button className="btn btn--primary" onClick={start}>
            New round
          </button>
          <button className="btn btn--ghost" onClick={() => setRound(null)}>
            Change settings
          </button>
        </div>
        <ol className="mi-review">
          {results.map((r) => (
            <li key={r.q.id} className={`mi-review__item mi-review__item--${r.right ? 'nailed' : 'missed'}`}>
              <div className="mi-review__head">
                <span className="mi-badge">{r.right ? 'Right' : 'Missed'}</span>
                <a href={`#/${r.q.topic}/${r.q.section}`}>
                  {r.q.topicTitle}: {r.q.title}
                </a>
              </div>
              <p className="mi-review__q">Output: {r.q.outputs.join(' / ')}</p>
              {r.guess.trim() && <p className="mi-review__mine">You said: {r.guess}</p>}
            </li>
          ))}
        </ol>
      </div>
    )
  }

  // ---------- question ----------
  const q = round[index]
  const tech = techById(q.tech)
  return (
    <div className="mi-q oq-q">
      <div className="mi-q__top">
        <button className="btn btn--ghost mi-quit" onClick={() => (results.length ? setRound(round.slice(0, results.length)) : setRound(null))}>
          End quiz
        </button>
        <span className="mi-q__count">
          Question {index + 1} of {round.length}
        </span>
        <span className="mi-timer">
          {results.filter((r) => r.right).length} ✓
        </span>
      </div>
      <div className="fc-progress" aria-hidden="true">
        <span style={{ width: `${(index / round.length) * 100}%` }} />
      </div>
      <article className="mi-card">
        <header className="fc-card__meta">
          <span className="fc-tag" style={{ background: tech.badge.bg, color: tech.badge.fg }}>
            {tech.label}
          </span>
          <span className="fc-card__topic">{q.title}</span>
        </header>
        <p className="oq-prompt">What does this print?</p>
        <CodeBlock code={q.code} lang={q.lang} />
        {!revealed ? (
          <>
            <label className="mi-answer">
              <span className="mi-answer__label">Your answer (optional)</span>
              <input
                className="oq-input"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && setRevealed(true)}
                placeholder="e.g. 3 3 3"
              />
            </label>
            <div className="mi-actions">
              <button className="btn btn--primary" onClick={() => setRevealed(true)}>
                Check answer
              </button>
            </div>
          </>
        ) : (
          <div className="mi-model">
            <h3>Output</h3>
            <p className="quiz__output">{q.outputs.join(' / ')}</p>
            {guess.trim() && (
              <div className="mi-yours">
                <h3>Your answer</h3>
                <p>{guess}</p>
              </div>
            )}
            {q.explanation.map((b, i) => (
              <BlockView key={i} block={b} />
            ))}
            <p className="mi-rate__q">Did you get it right?</p>
            <div className="mi-rate oq-rate" role="group" aria-label="Score yourself">
              <button className="fc-grade fc-grade--good" onClick={() => answer(true)}>
                <span className="fc-grade__label">I got it right</span>
              </button>
              <button className="fc-grade fc-grade--again" onClick={() => answer(false)}>
                <span className="fc-grade__label">I got it wrong</span>
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  )
}
