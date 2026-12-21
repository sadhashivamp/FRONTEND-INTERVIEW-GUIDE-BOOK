import { useMemo, useRef, useState } from 'react'
import { techs, topics, type TechId } from '../content'
import { cards, counts, useCardStore } from '../cards'
import { CHALLENGES, useChallengeStore } from '../challenges/store'
import {
  addDays,
  dayKey,
  exportBackup,
  importBackup,
  savePlan,
  streaks,
  useActivity,
  useBookmarks,
  useNotes,
  usePlan,
  useWeak,
  type Activity,
  type Plan,
} from '../userdata'

const WEEKS = 18

function Calendar({ activity }: { activity: Activity }) {
  // columns are weeks (oldest on the left), rows are Monday..Sunday
  const today = new Date()
  const mondayOffset = (today.getDay() + 6) % 7
  const start = addDays(today, -(WEEKS - 1) * 7 - mondayOffset)
  const cells = Array.from({ length: WEEKS * 7 }, (_, i) => addDays(start, i))
  const level = (n: number) => (n <= 0 ? 0 : n < 3 ? 1 : n < 8 ? 2 : n < 15 ? 3 : 4)
  const months: { col: number; label: string }[] = []
  cells.forEach((d, i) => {
    if (i % 7 === 0 && d.getDate() <= 7) months.push({ col: i / 7, label: d.toLocaleDateString(undefined, { month: 'short' }) })
  })
  return (
    <div className="cal" role="img" aria-label={`Study calendar for the last ${WEEKS} weeks`}>
      <div className="cal__months" style={{ gridTemplateColumns: `repeat(${WEEKS}, 15px)` }}>
        {months.map((m) => (
          <span key={m.col} style={{ gridColumn: m.col + 1 }}>
            {m.label}
          </span>
        ))}
      </div>
      <div className="cal__grid" style={{ gridTemplateColumns: `repeat(${WEEKS}, 15px)` }}>
        {cells.map((d) => {
          const k = dayKey(d)
          const n = activity[k] ?? 0
          const future = d > today
          return (
            <span
              key={k}
              className={`cal__cell cal__cell--${future ? 'future' : level(n)}`}
              title={future ? '' : `${d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}: ${n ? `${n} study actions` : 'no study'}`}
            />
          )
        })}
      </div>
      <div className="cal__legend" aria-hidden="true">
        Less
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`cal__cell cal__cell--${l}`} />
        ))}
        More
      </div>
    </div>
  )
}

// ---------- study plan ----------
function daysBetween(a: string, b: string) {
  return Math.round((new Date(b + 'T12:00:00').getTime() - new Date(a + 'T12:00:00').getTime()) / 86_400_000)
}

function makePlan(examDate: string, techIds: string[], learned: string[]): Plan {
  const todo = topics.filter((t) => techIds.includes(t.tech) && !learned.includes(t.slug)).map((t) => t.slug)
  const created = dayKey()
  const total = Math.max(1, daysBetween(created, examDate)) // keep the exam day itself for revision
  const studyDays = Math.max(1, total - 1)
  const days: string[][] = []
  let i = 0
  for (let d = 0; d < studyDays; d++) {
    const left = studyDays - d
    const take = Math.ceil((todo.length - i) / left)
    days.push(todo.slice(i, i + take))
    i += take
  }
  if (total > 1) days.push([]) // last day: revision
  return { created, examDate, techs: techIds, days }
}

function StudyPlan({ learned }: { learned: string[] }) {
  const plan = usePlan()
  const [date, setDate] = useState(dayKey(addDays(new Date(), 30)))
  const [chosen, setChosen] = useState<TechId[]>(['javascript', 'react', 'typescript'])
  const bySlug = useMemo(() => new Map(topics.map((t) => [t.slug, t])), [])

  if (!plan) {
    const todo = topics.filter((t) => chosen.includes(t.tech) && !learned.includes(t.slug)).length
    const days = Math.max(1, daysBetween(dayKey(), date))
    const valid = days >= 1 && chosen.length > 0
    return (
      <div className="plan plan--new">
        <p>Choose your interview date and the techs to cover. The app spreads the topics you haven't learned across the days, and keeps the last day for revision.</p>
        <label className="plan__date">
          Interview date{' '}
          <input type="date" value={date} min={dayKey(addDays(new Date(), 1))} onChange={(e) => setDate(e.target.value)} />
        </label>
        <ul className="mi-chips plan__techs">
          {techs.map((t) => {
            const on = chosen.includes(t.id)
            return (
              <li key={t.id}>
                <button className={`mi-chip ${on ? 'mi-chip--on' : ''}`} aria-pressed={on} onClick={() => setChosen(on ? chosen.filter((x) => x !== t.id) : [...chosen, t.id])}>
                  {t.name}
                </button>
              </li>
            )
          })}
        </ul>
        <p className="fc-keys">
          {todo} topics to cover in {days} day{days === 1 ? '' : 's'}: about {Math.ceil(todo / Math.max(1, days - 1))} topics a day.
        </p>
        <button className="btn btn--primary" disabled={!valid} onClick={() => savePlan(makePlan(date, chosen, learned))}>
          Create my plan
        </button>
      </div>
    )
  }

  const today = dayKey()
  const dayIndex = Math.min(plan.days.length - 1, Math.max(0, daysBetween(plan.created, today)))
  const daysLeft = daysBetween(today, plan.examDate)
  const todays = plan.days[dayIndex] ?? []
  const behind = plan.days.slice(0, dayIndex).flat().filter((s) => !learned.includes(s))
  const all = plan.days.flat()
  const done = all.filter((s) => learned.includes(s)).length
  const isRevisionDay = todays.length === 0 && dayIndex === plan.days.length - 1
  const examLabel = new Date(plan.examDate + 'T12:00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'long' })

  const topicLink = (slug: string) => {
    const t = bySlug.get(slug)
    if (!t) return null
    const isDone = learned.includes(slug)
    return (
      <li key={slug} className={isDone ? 'plan__done' : ''}>
        <span aria-hidden="true">{isDone ? '✓' : '○'}</span> <a href={`#/${slug}`}>{t.title}</a>
      </li>
    )
  }

  return (
    <div className="plan">
      <div className="plan__head">
        <div>
          <p className="plan__big">{daysLeft > 0 ? `${daysLeft} day${daysLeft === 1 ? '' : 's'} to your interview` : daysLeft === 0 ? 'Interview day. All the best! 🍀' : 'Your interview date has passed'}</p>
          <p className="fc-keys">
            {examLabel}. Day {dayIndex + 1} of {plan.days.length}. {done} of {all.length} planned topics learned.
          </p>
        </div>
        <button
          className="link-btn fc-reset"
          onClick={() => {
            if (confirm('Delete this study plan? Your learned topics are kept.')) savePlan(null)
          }}
        >
          Delete plan
        </button>
      </div>
      <div className="fc-tech__bar plan__bar" aria-hidden="true">
        <span style={{ width: `${(done / Math.max(1, all.length)) * 100}%` }} />
      </div>

      <h3>Today</h3>
      {isRevisionDay ? (
        <p>
          Revision day: do your <a href="#/flashcards">due flashcards</a>, your <a href="#/saved">weak spots</a> and one <a href="#/mock-interview">mock interview</a>.
        </p>
      ) : todays.length ? (
        <ul className="plan__list">{todays.map(topicLink)}</ul>
      ) : (
        <p>Nothing new today. Revise with flashcards.</p>
      )}
      {behind.length > 0 && (
        <>
          <h3>Catch up ({behind.length})</h3>
          <ul className="plan__list">{behind.map(topicLink)}</ul>
        </>
      )}
      <details className="plan__all">
        <summary>Full plan</summary>
        <ol>
          {plan.days.map((d, i) => (
            <li key={i} className={i === dayIndex ? 'plan__today' : ''}>
              <strong>
                {new Date(addDays(new Date(plan.created + 'T12:00:00'), i)).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}
              </strong>
              : {d.length ? d.map((s) => bySlug.get(s)?.title).filter(Boolean).join(', ') : 'Revision'}
            </li>
          ))}
        </ol>
      </details>
    </div>
  )
}

// ---------- backup ----------
function Backup() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState<string | null>(null)

  const download = () => {
    const blob = new Blob([exportBackup()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `interview-guide-backup-${dayKey()}.json`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMsg('Backup downloaded. Open the app on your other device and restore this file there.')
  }

  const restore = async (file: File) => {
    try {
      const text = await file.text()
      if (!confirm('Restore this backup? It replaces the progress saved on this device.')) return
      const n = importBackup(text)
      setMsg(`Restored ${n} items. Reloading…`)
      setTimeout(() => location.reload(), 600)
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Could not read that file.')
    }
  }

  return (
    <div className="backup">
      <p>
        Your progress is saved only in this browser. Download a backup to keep it safe or to move it to your phone or laptop: learned topics, flashcards, challenges, mock interviews, weak spots, bookmarks, notes and your plan.
      </p>
      <div className="backup__bar">
        <button className="btn btn--primary" onClick={download}>
          Download backup
        </button>
        <button className="btn btn--ghost" onClick={() => fileRef.current?.click()}>
          Restore from file
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) restore(f)
            e.target.value = ''
          }}
        />
      </div>
      {msg && (
        <p className="backup__msg" role="status">
          {msg}
        </p>
      )}
    </div>
  )
}

// ---------- page ----------
export function MePage({ learned }: { learned: string[] }) {
  const activity = useActivity()
  const cardStore = useCardStore()
  const chStore = useChallengeStore()
  const weak = useWeak()
  const bookmarks = useBookmarks()
  const notes = useNotes()
  const s = streaks(activity)
  const cardCounts = counts(cards, cardStore)
  const solved = CHALLENGES.filter((c) => chStore.solved[c.id]).length
  const learnedCount = topics.filter((t) => learned.includes(t.slug)).length

  return (
    <div className="fc me">
      <header className="fc__head">
        <p className="fc__eyebrow">Your progress</p>
        <h1>{s.studiedToday ? 'Nice, you studied today' : s.current > 0 ? 'Keep your streak going today' : 'Start a streak today'}</h1>
        <p className="fc__lede">Open a topic, review flashcards, solve a challenge or do a mock interview: any of these counts as a study day.</p>
      </header>

      <div className="fc-stats me-stats">
        <div className="fc-stat fc-stat--due">
          <span className="fc-stat__n">🔥 {s.current}</span>
          <span className="fc-stat__l">day streak (best {s.best})</span>
        </div>
        <div className="fc-stat">
          <span className="fc-stat__n">
            {learnedCount}
            <small>/{topics.length}</small>
          </span>
          <span className="fc-stat__l">topics learned</span>
        </div>
        <div className="fc-stat">
          <span className="fc-stat__n">{cardCounts.learned}</span>
          <span className="fc-stat__l">flashcards learning ({cardCounts.due} due)</span>
        </div>
        <div className="fc-stat">
          <span className="fc-stat__n">
            {solved}
            <small>/{CHALLENGES.length}</small>
          </span>
          <span className="fc-stat__l">challenges solved</span>
        </div>
      </div>

      <section className="fc-section">
        <h2>Study calendar</h2>
        <Calendar activity={activity} />
        <p className="fc-keys">{s.totalDays} study day{s.totalDays === 1 ? '' : 's'} so far.</p>
      </section>

      <section className="fc-section">
        <h2>Progress by tech</h2>
        <ul className="me-techs">
          {techs.map((t) => {
            const done = t.topics.filter((x) => learned.includes(x.slug)).length
            return (
              <li key={t.id}>
                <a href={`#/${t.id}`} className="me-tech">
                  <span className="fc-tag" style={{ background: t.badge.bg, color: t.badge.fg }}>
                    {t.label}
                  </span>
                  <span className="me-tech__name">{t.name}</span>
                  <span className="me-tech__n">
                    {done}/{t.topics.length}
                  </span>
                  <span className="fc-tech__bar" aria-hidden="true">
                    <span style={{ width: `${(done / Math.max(1, t.topics.length)) * 100}%` }} />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="fc-section">
        <h2>Study plan</h2>
        <StudyPlan learned={learned} />
      </section>

      <section className="fc-section">
        <h2>Saved</h2>
        <div className="me-links">
          <a className="btn btn--ghost" href="#/saved">
            ⚑ Weak spots ({weak.length})
          </a>
          <a className="btn btn--ghost" href="#/saved/bookmarks">
            Bookmarks ({bookmarks.length})
          </a>
          <a className="btn btn--ghost" href="#/saved/notes">
            Notes ({Object.keys(notes).length})
          </a>
        </div>
      </section>

      <section className="fc-section">
        <h2>Backup and restore</h2>
        <Backup />
      </section>
    </div>
  )
}
