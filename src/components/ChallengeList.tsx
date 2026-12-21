import { useState } from 'react'
import { CHALLENGES, resetChallenges, useChallengeStore } from '../challenges/store'
import type { Challenge } from '../challenges/types'

type Group = 'all' | 'frontend' | 'dsa'
type Diff = 'all' | Challenge['difficulty']
type Status = 'all' | 'todo' | 'solved'

const LEVELS: Challenge['difficulty'][] = ['Easy', 'Medium', 'Hard']

export function ChallengeList() {
  const store = useChallengeStore()
  const [group, setGroup] = useState<Group>('all')
  const [diff, setDiff] = useState<Diff>('all')
  const [status, setStatus] = useState<Status>('all')

  const shown = CHALLENGES.filter(
    (c) =>
      (group === 'all' || c.group === group) &&
      (diff === 'all' || c.difficulty === diff) &&
      (status === 'all' || (status === 'solved' ? !!store.solved[c.id] : !store.solved[c.id])),
  )
  const solvedCount = CHALLENGES.filter((c) => store.solved[c.id]).length
  const nextUp = CHALLENGES.find((c) => !store.solved[c.id] && store.tried[c.id]) ?? CHALLENGES.find((c) => !store.solved[c.id])

  const seg = <T extends string>(value: T, current: T, set: (v: T) => void, label: string) => (
    <button key={value} className={`ch-seg ${current === value ? 'ch-seg--on' : ''}`} aria-pressed={current === value} onClick={() => set(value)}>
      {label}
    </button>
  )

  return (
    <div className="fc ch">
      <header className="fc__head">
        <p className="fc__eyebrow">Write code, run the tests</p>
        <h1>Coding challenges</h1>
        <p className="fc__lede">
          {CHALLENGES.length} problems interviewers ask: frontend JavaScript (debounce, Promise.all, polyfills) and classic DSA. Your
          code runs against test cases, including hidden edge cases when you submit.
        </p>
      </header>

      <div className="fc-stats ch-stats">
        <div className="fc-stat fc-stat--due">
          <span className="fc-stat__n">
            {solvedCount}
            <small>/{CHALLENGES.length}</small>
          </span>
          <span className="fc-stat__l">solved</span>
        </div>
        {LEVELS.map((l) => {
          const all = CHALLENGES.filter((c) => c.difficulty === l)
          const done = all.filter((c) => store.solved[c.id]).length
          return (
            <div key={l} className="fc-stat">
              <span className="fc-stat__n">
                {done}
                <small>/{all.length}</small>
              </span>
              <span className="fc-stat__l">{l}</span>
            </div>
          )
        })}
      </div>

      {nextUp && (
        <a className="btn btn--primary fc-start" href={`#/challenges/${nextUp.id}`}>
          {store.tried[nextUp.id] ? 'Continue' : solvedCount ? 'Next' : 'Start'}: {nextUp.title}
        </a>
      )}

      <div className="ch-filters">
        <div className="ch-segs" role="group" aria-label="Type">
          {seg('all', group, setGroup, 'All')}
          {seg('frontend', group, setGroup, 'Frontend JS')}
          {seg('dsa', group, setGroup, 'DSA')}
        </div>
        <div className="ch-segs" role="group" aria-label="Difficulty">
          {seg('all', diff, setDiff, 'Any level')}
          {LEVELS.map((l) => seg(l, diff, setDiff, l))}
        </div>
        <div className="ch-segs" role="group" aria-label="Status">
          {seg('all', status, setStatus, 'All')}
          {seg('todo', status, setStatus, 'To do')}
          {seg('solved', status, setStatus, 'Solved')}
        </div>
      </div>

      <ol className="ch-list">
        {shown.map((c) => {
          const solved = !!store.solved[c.id]
          const tried = !!store.tried[c.id]
          return (
            <li key={c.id}>
              <a href={`#/challenges/${c.id}`} className="ch-row">
                <span className={`ch-status ${solved ? 'ch-status--done' : tried ? 'ch-status--tried' : ''}`} aria-label={solved ? 'Solved' : tried ? 'Tried' : 'Not started'}>
                  {solved ? '✓' : tried ? '•' : ''}
                </span>
                <span className="ch-row__body">
                  <span className="ch-row__title">{c.title}</span>
                  <span className="ch-row__tags">
                    {c.group === 'frontend' ? 'Frontend JS' : 'DSA'}, {c.tags.join(', ')}
                  </span>
                </span>
                <span className={`ch-diff ch-diff--${c.difficulty.toLowerCase()}`}>{c.difficulty}</span>
              </a>
            </li>
          )
        })}
        {shown.length === 0 && <li className="ch-empty">No challenges match these filters.</li>}
      </ol>

      {solvedCount + Object.keys(store.tried).length > 0 && (
        <p className="ch-reset">
          <button
            className="link-btn fc-reset"
            onClick={() => {
              if (confirm('Reset all challenge progress and your saved code? This cannot be undone.')) resetChallenges()
            }}
          >
            Reset challenge progress
          </button>
        </p>
      )}
    </div>
  )
}
