import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { techById, techs, topics, type TechId } from '../content'
import {
  cards,
  buildSession,
  cardsFor,
  counts,
  dueSoon,
  grade,
  intervalLabel,
  newTodaySnapshot,
  resetProgress,
  setSettings,
  stateOf,
  undoGrade,
  useCardStore,
  type Card,
  type CardState,
  type Grade,
} from '../cards'
import { play, speakable, stop, supported, useSpeech } from '../speech'
import { useWeak } from '../userdata'

const GRADES: { g: Grade; label: string; key: string }[] = [
  { g: 0, label: 'Again', key: '1' },
  { g: 1, label: 'Hard', key: '2' },
  { g: 2, label: 'Good', key: '3' },
  { g: 3, label: 'Easy', key: '4' },
]

const LEARNING_WINDOW = 20 * 60_000 // cards due again within 20 min come back in this session

type History = { card: Card; prev: CardState | undefined; newToday: ReturnType<typeof newTodaySnapshot>; requeued: boolean }

function Review({ initial, onExit, title }: { initial: Card[]; onExit: () => void; title: string }) {
  const [queue, setQueue] = useState<Card[]>(initial)
  const [flipped, setFlipped] = useState(false)
  const [done, setDone] = useState(0)
  const [again, setAgain] = useState(0)
  const [history, setHistory] = useState<History[]>([])
  const speech = useSpeech()
  const card = queue[0]
  const totalRef = useRef(initial.length)
  const answerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => () => stop(), [])
  useEffect(() => {
    stop()
  }, [card?.id, flipped])
  useEffect(() => {
    if (flipped) answerRef.current?.focus()
  }, [flipped])

  const rate = useCallback(
    (g: Grade) => {
      if (!card) return
      const prev = stateOf(card.id)
      const newToday = newTodaySnapshot()
      grade(card.id, g)
      const next = stateOf(card.id)!
      const requeue = next.due - Date.now() <= LEARNING_WINDOW
      setHistory((h) => [...h, { card, prev, newToday, requeued: requeue }])
      setQueue((q) => (requeue ? [...q.slice(1), card] : q.slice(1)))
      if (requeue) totalRef.current++
      if (g === 0) setAgain((a) => a + 1)
      setDone((d) => d + 1)
      setFlipped(false)
    },
    [card],
  )

  const undo = useCallback(() => {
    const last = history[history.length - 1]
    if (!last) return
    undoGrade(last.card.id, last.prev, last.newToday)
    setHistory((h) => h.slice(0, -1))
    setQueue((q) => {
      const rest = last.requeued ? q.filter((c, i) => !(c.id === last.card.id && i === q.length - 1)) : q
      return [last.card, ...rest]
    })
    if (last.requeued) totalRef.current--
    setDone((d) => d - 1)
    setFlipped(true)
  }, [history])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, select')) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (!flipped && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault()
        setFlipped(true)
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        rate((Number(e.key) - 1) as Grade)
      } else if (e.key.toLowerCase() === 'u') undo()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [flipped, rate, undo])

  if (!card) {
    const soon = dueSoon(initial)
    return (
      <div className="fc-done">
        <h2>Session done</h2>
        <p>
          You reviewed {done} card{done === 1 ? '' : 's'}
          {again ? `, and ${again} went back for another try` : ''}.
        </p>
        {soon && <p>Some cards you're still learning come back in about {Math.max(1, Math.round((soon - Date.now()) / 60_000))} minutes.</p>}
        <div className="fc-done__actions">
          <button className="btn btn--primary" onClick={onExit}>
            Back to flashcards
          </button>
          {history.length > 0 && (
            <button className="btn btn--ghost" onClick={undo}>
              Undo last answer
            </button>
          )}
        </div>
      </div>
    )
  }

  const tech = techById(card.tech)
  const state = stateOf(card.id)
  const reading = speech.status !== 'idle'
  const speak = () => {
    if (reading) return stop()
    const text = flipped ? `${card.front}. ${card.back}` : card.front
    play([{ key: 'card', section: 'card', text: speakable(text) }], 'section')
  }

  return (
    <div className="fc-review">
      <div className="fc-review__top">
        <button className="btn btn--ghost fc-exit" onClick={onExit}>
          ← {title}
        </button>
        <span className="fc-count" aria-live="polite">
          {done} done, {queue.length} left
        </span>
      </div>
      <div className="fc-progress" aria-hidden="true">
        <span style={{ width: `${(done / Math.max(1, done + queue.length)) * 100}%` }} />
      </div>

      <article className={`fc-card ${flipped ? 'fc-card--flipped' : ''}`} aria-live="polite">
        <header className="fc-card__meta">
          <span className="fc-tag" style={{ background: tech.badge.bg, color: tech.badge.fg }}>
            {tech.label}
          </span>
          <a href={`#/${card.topic}/${card.section}`} className="fc-card__topic">
            {card.topicTitle}
          </a>
          {!state && <span className="fc-new">New</span>}
          {supported && (
            <button className={`speak ${reading ? 'speak--on' : ''}`} onClick={speak} aria-label={reading ? 'Stop reading' : 'Read card aloud'}>
              {reading ? (
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                  <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                  <path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          )}
        </header>
        <p className="fc-card__kind">{card.kind === 'definition' ? 'Explain this in your own words' : 'Interview question'}</p>
        <h2 className="fc-card__front">{card.front}</h2>
        {flipped ? (
          <div className="fc-card__back">
            {card.back.split('\n\n').map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ) : (
          <button className="btn btn--primary fc-show" onClick={() => setFlipped(true)}>
            Show answer <kbd>Space</kbd>
          </button>
        )}
      </article>

      {flipped && (
        <div className="fc-grades" role="group" aria-label="How well did you remember it?">
          {GRADES.map(({ g, label, key }, i) => (
            <button
              key={g}
              ref={i === 2 ? answerRef : undefined}
              className={`fc-grade fc-grade--${label.toLowerCase()}`}
              onClick={() => rate(g)}
            >
              <span className="fc-grade__label">{label}</span>
              <span className="fc-grade__next">{intervalLabel(state, g)}</span>
              <kbd className="fc-grade__key">{key}</kbd>
            </button>
          ))}
        </div>
      )}
      <p className="fc-help">
        Answer in your head first, then check. <strong>Again</strong> if you forgot, <strong>Good</strong> if you got it.
        {history.length > 0 && (
          <>
            {' '}
            <button className="link-btn" onClick={undo}>
              Undo
            </button>
          </>
        )}
      </p>
    </div>
  )
}

export function Flashcards({ topicSlug }: { topicSlug?: string }) {
  const store = useCardStore()
  const [session, setSession] = useState<Card[] | null>(null)
  const weakIds = useWeak()
  const isWeak = topicSlug === 'weak'
  const topic = topicSlug && !isWeak ? topics.find((t) => t.slug === topicSlug) : undefined
  const selected = store.settings.techs
  const list = useMemo(
    () => (isWeak ? weakIds.map((id) => cards.find((c) => c.id === id)).filter((c): c is Card => !!c) : cardsFor(topic ? { topic: topic.slug } : { techs: selected })),
    [isWeak, weakIds, topic, selected],
  )
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const c = useMemo(() => counts(list, store), [list, store])

  useEffect(() => {
    setSession(null)
  }, [topicSlug])

  const title = isWeak ? 'Weak spots' : topic ? topic.title : 'Flashcards'

  if (session) return <Review initial={session} title={title} onExit={() => setSession(null)} />

  if (isWeak)
    return (
      <div className="fc">
        <header className="fc__head">
          <p className="fc__eyebrow">Practise what you don't know yet</p>
          <h1>Weak spots</h1>
          <p className="fc__lede">
            {list.length} question{list.length === 1 ? '' : 's'} you marked "I don't know yet". Remove them from the <a href="#/saved">weak spots list</a> once you know them.
          </p>
        </header>
        {list.length ? (
          <button className="btn btn--primary fc-start" onClick={() => setSession([...list].sort(() => Math.random() - 0.5))}>
            Start: {list.length} cards
          </button>
        ) : (
          <p>
            No weak spots yet. Press <em>⚐ I don't know yet</em> on any interview question.
          </p>
        )}
      </div>
    )

  const toggleTech = (id: TechId) => {
    const next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]
    if (next.length) setSettings({ techs: next })
  }

  const sessionCards = buildSession(list, { ignoreNewLimit: !!topic })
  const extraNew = list.filter((x) => !store.states[x.id]).slice(0, 10)

  return (
    <div className="fc">
      <header className="fc__head">
        <p className="fc__eyebrow">{topic ? `${techById(topic.tech).name} flashcards` : 'Revise with spaced repetition'}</p>
        <h1>{title}</h1>
        <p className="fc__lede">
          {topic
            ? `${list.length} cards from this topic: every definition and interview question.`
            : 'Cards come back just before you would forget them. Cards you know well come back less often, and cards you find hard come back sooner.'}
        </p>
      </header>

      <div className="fc-stats">
        <div className="fc-stat fc-stat--due">
          <span className="fc-stat__n">{c.due}</span>
          <span className="fc-stat__l">due to revise</span>
        </div>
        <div className="fc-stat">
          <span className="fc-stat__n">{topic ? c.fresh : c.newToShow}</span>
          <span className="fc-stat__l">{topic ? 'not seen yet' : 'new today'}</span>
        </div>
        <div className="fc-stat">
          <span className="fc-stat__n">{c.learned}</span>
          <span className="fc-stat__l">learning</span>
        </div>
        <div className="fc-stat">
          <span className="fc-stat__n">{c.mature}</span>
          <span className="fc-stat__l">remembered well</span>
        </div>
      </div>

      <div className="fc__start">
        {sessionCards.length > 0 ? (
          <button className="btn btn--primary fc-start" onClick={() => setSession(sessionCards)}>
            Start: {sessionCards.length} card{sessionCards.length === 1 ? '' : 's'}
          </button>
        ) : (
          <div className="fc-empty">
            <p>
              <strong>All caught up.</strong>{' '}
              {topic ? 'You have seen every card here and none are due.' : "You've finished today's cards."}
            </p>
            {extraNew.length > 0 && !topic && (
              <button className="btn btn--ghost" onClick={() => setSession(extraNew)}>
                Learn {extraNew.length} more new cards
              </button>
            )}
            {topic && (
              <button className="btn btn--ghost" onClick={() => setSession([...list])}>
                Practise all {list.length} again
              </button>
            )}
          </div>
        )}
        {topic && (
          <a className="fc__all" href="#/flashcards">
            All flashcards
          </a>
        )}
      </div>

      {!topic && (
        <>
          <section className="fc-section">
            <h2>Techs to include</h2>
            <ul className="fc-techs">
              {techs.map((t) => {
                const tc = counts(cardsFor({ techs: [t.id] }), store)
                const on = selected.includes(t.id)
                return (
                  <li key={t.id}>
                    <label className={`fc-tech ${on ? 'fc-tech--on' : ''}`}>
                      <input type="checkbox" checked={on} onChange={() => toggleTech(t.id)} />
                      <span className="fc-tag" style={{ background: t.badge.bg, color: t.badge.fg }}>
                        {t.label}
                      </span>
                      <span className="fc-tech__name">{t.name}</span>
                      <span className="fc-tech__nums">
                        {tc.due > 0 && <span className="fc-tech__due">{tc.due} due</span>}
                        <span>
                          {tc.learned}/{tc.total}
                        </span>
                      </span>
                      <span className="fc-tech__bar" aria-hidden="true">
                        <span style={{ width: `${(tc.learned / Math.max(1, tc.total)) * 100}%` }} />
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="fc-section fc-settings">
            <label>
              New cards per day{' '}
              <select value={store.settings.newPerDay} onChange={(e) => setSettings({ newPerDay: Number(e.target.value) })}>
                {[5, 10, 20, 30, 50, 100].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <button
              className="link-btn fc-reset"
              onClick={() => {
                if (confirm('Reset all flashcard progress? This cannot be undone.')) resetProgress()
              }}
            >
              Reset flashcard progress
            </button>
          </section>

          <section className="fc-section fc-how">
            <h2>How it works</h2>
            <ol>
              <li>Read the question and answer it in your head, or out loud.</li>
              <li>Press Show answer and compare.</li>
              <li>
                Rate yourself: <strong>Again</strong> (forgot, see it in a minute), <strong>Hard</strong>, <strong>Good</strong>{' '}
                or <strong>Easy</strong>. Each button shows when you'll see the card next.
              </li>
              <li>Come back daily. A few minutes a day beats hours before the interview.</li>
            </ol>
            <p className="fc-keys">
              Keyboard: <kbd>Space</kbd> show answer, <kbd>1</kbd>–<kbd>4</kbd> rate, <kbd>U</kbd> undo.
            </p>
          </section>
        </>
      )}
    </div>
  )
}
