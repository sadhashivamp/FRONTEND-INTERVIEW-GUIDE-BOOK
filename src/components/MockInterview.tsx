import { useCallback, useEffect, useRef, useState } from 'react'
import { techById, techs, type TechId } from '../content'
import { cards, markForReview, type Card } from '../cards'
import { play, speakable, stop, supported as speechSupported } from '../speech'
import { logActivity, toggleWeak } from '../userdata'

// ---------- settings and history (saved in this browser) ----------
type Rating = 'nailed' | 'partly' | 'missed' | 'skipped'
type Answer = { id: string; rating: Rating; text: string; seconds: number }
type Settings = { techs: TechId[]; count: number; seconds: number; readAloud: boolean }
type Past = { date: number; techs: TechId[]; count: number; score: number }

const SETTINGS_KEY = 'fig-mock-settings'
const HISTORY_KEY = 'fig-mock-history'
const ASKED_KEY = 'fig-mock-asked'

function read<T>(key: string, fallback: T): T {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? 'null')
    return v ?? fallback
  } catch {
    return fallback
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked */
  }
}

const QUESTION_TECHS = techs.filter((t) => cards.some((c) => c.kind === 'question' && c.tech === t.id))
const DEFAULT_SETTINGS: Settings = { techs: ['javascript', 'react'], count: 10, seconds: 120, readAloud: true }

// ---------- speech to text (Chrome, Edge, Safari) ----------
type Recognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  start: () => void
  stop: () => void
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error: string }) => void) | null
}
const RecognitionCtor: (new () => Recognition) | undefined =
  typeof window !== 'undefined'
    ? ((window as unknown as Record<string, unknown>).SpeechRecognition as new () => Recognition) ??
      ((window as unknown as Record<string, unknown>).webkitSpeechRecognition as new () => Recognition)
    : undefined

function pickQuestions(s: Settings): Card[] {
  const asked = new Set(read<string[]>(ASKED_KEY, []))
  const pool = cards.filter((c) => c.kind === 'question' && s.techs.includes(c.tech))
  const shuffle = <T,>(a: T[]) => {
    const r = [...a]
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[r[i], r[j]] = [r[j], r[i]]
    }
    return r
  }
  // questions not asked recently come first, mixed across the chosen techs
  const fresh = shuffle(pool.filter((c) => !asked.has(c.id)))
  const old = shuffle(pool.filter((c) => asked.has(c.id)))
  return [...fresh, ...old].slice(0, s.count)
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

// ---------- one question ----------
function QuestionView({
  card,
  index,
  total,
  settings,
  onDone,
  onQuit,
}: {
  card: Card
  index: number
  total: number
  settings: Settings
  onDone: (a: Answer) => void
  onQuit: () => void
}) {
  const [text, setText] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [listening, setListening] = useState(false)
  const [micError, setMicError] = useState<string | null>(null)
  const recRef = useRef<Recognition | null>(null)
  const baseText = useRef('')
  const tech = techById(card.tech)
  const limit = settings.seconds

  const stopMic = useCallback(() => {
    recRef.current?.stop()
    recRef.current = null
    setListening(false)
  }, [])

  const reveal = useCallback(
    (fromTimer = false) => {
      stopMic()
      stop()
      setRevealed(true)
      if (fromTimer) setTimeUp(true)
    },
    [stopMic],
  )

  // read the question aloud
  useEffect(() => {
    if (settings.readAloud && speechSupported) {
      play([{ key: 'q', section: 'mock', text: speakable(`Question ${index + 1}. ${card.front}`) }], 'section')
    }
    return () => {
      stop()
    }
  }, [card.id, index, settings.readAloud, card.front])

  // timer
  useEffect(() => {
    if (revealed) return
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => window.clearInterval(id)
  }, [revealed])
  useEffect(() => {
    if (limit > 0 && elapsed >= limit && !revealed) reveal(true)
  }, [elapsed, limit, revealed, reveal])

  useEffect(() => () => recRef.current?.stop(), [])

  const startMic = () => {
    if (!RecognitionCtor) return
    stop() // don't transcribe the app's own voice
    setMicError(null)
    const rec = new RecognitionCtor()
    rec.lang = 'en-IN'
    rec.continuous = true
    rec.interimResults = true
    baseText.current = text ? text.replace(/\s*$/, ' ') : ''
    let finalText = ''
    rec.onresult = (e) => {
      let interim = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) finalText += r[0].transcript + ' '
        else interim += r[0].transcript
      }
      setText(baseText.current + finalText + interim)
    }
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed')
        setMicError('Microphone access was blocked. Allow it in the browser’s site settings, or type your answer.')
      else if (e.error === 'network') setMicError('Speech to text needs an internet connection in this browser.')
      else if (e.error !== 'aborted' && e.error !== 'no-speech') setMicError(`Speech to text stopped (${e.error}).`)
    }
    rec.onend = () => {
      setListening(false)
      recRef.current = null
    }
    try {
      rec.start()
      recRef.current = rec
      setListening(true)
    } catch {
      setMicError('Could not start the microphone.')
    }
  }

  const remaining = limit > 0 ? Math.max(0, limit - elapsed) : elapsed
  const finish = (rating: Rating) => onDone({ id: card.id, rating, text, seconds: elapsed })

  return (
    <div className="mi-q">
      <div className="mi-q__top">
        <button className="btn btn--ghost mi-quit" onClick={onQuit}>
          End interview
        </button>
        <span className="mi-q__count">
          Question {index + 1} of {total}
        </span>
        <span
          className={`mi-timer ${limit > 0 && remaining <= 15 && !revealed ? 'mi-timer--low' : ''}`}
          aria-label={limit > 0 ? `${remaining} seconds left` : `${elapsed} seconds`}
        >
          {fmt(remaining)}
        </span>
      </div>
      <div className="fc-progress" aria-hidden="true">
        <span style={{ width: `${(index / total) * 100}%` }} />
      </div>

      <article className="mi-card">
        <header className="fc-card__meta">
          <span className="fc-tag" style={{ background: tech.badge.bg, color: tech.badge.fg }}>
            {tech.label}
          </span>
          <span className="fc-card__topic">{card.topicTitle}</span>
          {speechSupported && (
            <button
              className="speak"
              onClick={() => play([{ key: 'q', section: 'mock', text: speakable(card.front) }], 'section')}
              aria-label="Read the question again"
              title="Read the question again"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                <path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </header>
        <h2 className="mi-card__q">{card.front}</h2>

        {!revealed && (
        <label className="mi-answer">
          <span className="mi-answer__label">
            Your answer {RecognitionCtor ? '(speak or type, optional)' : '(type it, optional)'}
          </span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            placeholder="Answer out loud like a real interview, or type the main points here."
          />
        </label>
        )}
        {!revealed && (
          <div className="mi-actions">
            {RecognitionCtor && (
              <button className={`btn btn--ghost mi-mic ${listening ? 'mi-mic--on' : ''}`} onClick={listening ? stopMic : startMic}>
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                  <rect x="9" y="3" width="6" height="12" rx="3" fill="currentColor" />
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                {listening ? 'Stop recording' : 'Speak my answer'}
              </button>
            )}
            <button className="btn btn--primary" onClick={() => reveal()}>
              Show model answer
            </button>
            <button className="link-btn mi-skip" onClick={() => finish('skipped')}>
              Skip
            </button>
          </div>
        )}
        {listening && <p className="mi-listening">Listening… speak your answer.</p>}
        {micError && <p className="mi-error">{micError}</p>}

        {revealed && (
          <div className="mi-model">
            {timeUp && <p className="mi-timeup">Time's up. Here's the model answer.</p>}
            <h3>Model answer</h3>
            <p>{card.back}</p>
            {text.trim() && (
              <div className="mi-yours">
                <h3>Your answer</h3>
                <p>{text}</p>
              </div>
            )}
            <p className="mi-rate__q">How did you do?</p>
            <div className="mi-rate" role="group" aria-label="Rate your answer">
              <button className="fc-grade fc-grade--good" onClick={() => finish('nailed')}>
                <span className="fc-grade__label">Nailed it</span>
              </button>
              <button className="fc-grade fc-grade--hard" onClick={() => finish('partly')}>
                <span className="fc-grade__label">Partly</span>
              </button>
              <button className="fc-grade fc-grade--again" onClick={() => finish('missed')}>
                <span className="fc-grade__label">Missed it</span>
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  )
}

// ---------- results ----------
function Results({ questions, answers, onAgain, onSetup }: { questions: Card[]; answers: Answer[]; onAgain: () => void; onSetup: () => void }) {
  const [added, setAdded] = useState(false)
  const score = answers.reduce((n, a) => n + (a.rating === 'nailed' ? 1 : a.rating === 'partly' ? 0.5 : 0), 0)
  const pct = Math.round((score / Math.max(1, answers.length)) * 100)
  const weak = answers.filter((a) => a.rating === 'missed' || a.rating === 'partly' || a.rating === 'skipped')
  const byId = new Map(questions.map((q) => [q.id, q]))
  const verdict =
    pct >= 80 ? 'Interview ready on these topics.' : pct >= 50 ? 'Good base. Revise the ones you missed.' : 'Keep going. Revise these topics, then try again.'
  const label: Record<Rating, string> = { nailed: 'Nailed it', partly: 'Partly', missed: 'Missed', skipped: 'Skipped' }

  return (
    <div className="mi-results">
      <p className="fc__eyebrow">Mock interview finished</p>
      <h1>
        {pct}% <span className="mi-results__sub">({score} of {answers.length})</span>
      </h1>
      <p className="fc__lede">{verdict}</p>
      <div className="mi-results__actions">
        {weak.length > 0 && (
          <button
            className="btn btn--primary"
            disabled={added}
            onClick={() => {
              markForReview(weak.map((a) => a.id))
              weak.forEach((a) => toggleWeak(a.id, true))
              setAdded(true)
            }}
          >
            {added ? `Added ${weak.length} to weak spots and today's flashcards` : `Add ${weak.length} weak answers to weak spots and flashcards`}
          </button>
        )}
        <button className="btn btn--ghost" onClick={onAgain}>
          New interview, same settings
        </button>
        <button className="btn btn--ghost" onClick={onSetup}>
          Change settings
        </button>
      </div>
      <ol className="mi-review">
        {answers.map((a) => {
          const q = byId.get(a.id)!
          return (
            <li key={a.id} className={`mi-review__item mi-review__item--${a.rating}`}>
              <div className="mi-review__head">
                <span className="mi-badge">{label[a.rating]}</span>
                <a href={`#/${q.topic}/${q.section}`}>{q.topicTitle}</a>
              </div>
              <p className="mi-review__q">{q.front}</p>
              <details>
                <summary>Model answer{a.text.trim() ? ' and your answer' : ''}</summary>
                <p>{q.back}</p>
                {a.text.trim() && (
                  <p className="mi-review__mine">
                    <strong>You said:</strong> {a.text}
                  </p>
                )}
              </details>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

// ---------- page ----------
export function MockInterview() {
  const [settings, setSettingsState] = useState<Settings>(() => {
    const s = read<Settings>(SETTINGS_KEY, DEFAULT_SETTINGS)
    const valid = s.techs?.filter((t) => QUESTION_TECHS.some((q) => q.id === t)) ?? []
    return { ...DEFAULT_SETTINGS, ...s, techs: valid.length ? valid : DEFAULT_SETTINGS.techs }
  })
  const [questions, setQuestions] = useState<Card[] | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [history, setHistory] = useState<Past[]>(() => read<Past[]>(HISTORY_KEY, []))
  const update = (patch: Partial<Settings>) => {
    const next = { ...settings, ...patch }
    setSettingsState(next)
    write(SETTINGS_KEY, next)
  }
  const pool = cards.filter((c) => c.kind === 'question' && settings.techs.includes(c.tech)).length

  useEffect(() => () => stop(), [])

  const start = () => {
    const qs = pickQuestions(settings)
    setAnswers([])
    setQuestions(qs)
    window.scrollTo(0, 0)
  }

  const finishQuestion = (a: Answer) => {
    const next = [...answers, a]
    setAnswers(next)
    window.scrollTo(0, 0)
    if (questions && next.length === questions.length) saveSession(next)
  }

  const saveSession = (all: Answer[]) => {
    if (!all.length) return
    logActivity(all.length)
    const score = all.reduce((n, a) => n + (a.rating === 'nailed' ? 1 : a.rating === 'partly' ? 0.5 : 0), 0)
    const past: Past = { date: Date.now(), techs: settings.techs, count: all.length, score }
    const h = [past, ...history].slice(0, 30)
    setHistory(h)
    write(HISTORY_KEY, h)
    const asked = read<string[]>(ASKED_KEY, [])
    write(ASKED_KEY, [...all.map((a) => a.id), ...asked].slice(0, 600))
  }

  if (questions) {
    const done = answers.length >= questions.length
    if (done)
      return (
        <Results
          questions={questions}
          answers={answers}
          onAgain={start}
          onSetup={() => {
            setQuestions(null)
            setAnswers([])
          }}
        />
      )
    const i = answers.length
    return (
      <QuestionView
        key={questions[i].id}
        card={questions[i]}
        index={i}
        total={questions.length}
        settings={settings}
        onDone={finishQuestion}
        onQuit={() => {
          stop()
          if (answers.length) {
            saveSession(answers)
            setQuestions(questions.slice(0, answers.length))
          } else setQuestions(null)
        }}
      />
    )
  }

  return (
    <div className="fc mi">
      <header className="fc__head">
        <p className="fc__eyebrow">Practise like the real thing</p>
        <h1>Mock interview</h1>
        <p className="fc__lede">
          Random questions from the techs you pick, read aloud with a timer. Answer out loud
          {RecognitionCtor ? ' (the app can write down what you say)' : ''}, check the model answer, and rate yourself. Questions
          you miss can go straight into your flashcards.
        </p>
      </header>

      <section className="fc-section">
        <h2>Techs</h2>
        <ul className="mi-chips">
          {QUESTION_TECHS.map((t) => {
            const on = settings.techs.includes(t.id)
            return (
              <li key={t.id}>
                <button
                  className={`mi-chip ${on ? 'mi-chip--on' : ''}`}
                  aria-pressed={on}
                  onClick={() => {
                    const next = on ? settings.techs.filter((x) => x !== t.id) : [...settings.techs, t.id]
                    if (next.length) update({ techs: next })
                  }}
                >
                  {t.name}
                </button>
              </li>
            )
          })}
        </ul>
        <p className="fc-keys">{pool} questions to pick from.</p>
      </section>

      <section className="fc-section mi-options">
        <label>
          Questions
          <select value={settings.count} onChange={(e) => update({ count: Number(e.target.value) })}>
            {[5, 10, 15, 20, 30].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label>
          Time per question
          <select value={settings.seconds} onChange={(e) => update({ seconds: Number(e.target.value) })}>
            <option value={60}>1 minute</option>
            <option value={120}>2 minutes</option>
            <option value={180}>3 minutes</option>
            <option value={0}>No limit</option>
          </select>
        </label>
        {speechSupported && (
          <label className="mi-check">
            <input type="checkbox" checked={settings.readAloud} onChange={(e) => update({ readAloud: e.target.checked })} />
            Read questions aloud
          </label>
        )}
      </section>

      <button className="btn btn--primary fc-start mi-start" onClick={start}>
        Start interview
      </button>

      {history.length > 0 && (
        <section className="fc-section">
          <div className="mi-history__head">
            <h2>Your past interviews</h2>
            <button
              className="link-btn fc-reset"
              onClick={() => {
                if (confirm('Clear your past interview scores and start fresh? Questions you were asked before can come up again.')) {
                  write(HISTORY_KEY, [])
                  write(ASKED_KEY, [])
                  setHistory([])
                }
              }}
            >
              Clear history
            </button>
          </div>
          <ul className="mi-history">
            {history.slice(0, 8).map((h) => (
              <li key={h.date}>
                <span className="mi-history__score">{Math.round((h.score / Math.max(1, h.count)) * 100)}%</span>
                <span>
                  {h.score} of {h.count}, {h.techs.map((t) => techById(t).name).join(', ')}
                </span>
                <span className="mi-history__date">
                  {new Date(h.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
