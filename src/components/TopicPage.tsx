import { useEffect, useMemo, useState } from 'react'
import type { Section, Topic } from '../content'
import { BlockView, CodeBlock } from './Blocks'
import { play, sectionChunks, stop, supported, topicChunks, useSpeech } from '../speech'
import { SpeakButton, SpeechPlayer } from './SpeechPlayer'
import { cardsFor, hash } from '../cards'
import { practicalForTopic } from '../practical/practical'
import {
  logActivity,
  logTopicVisit,
  saveNote,
  setRevisionMode,
  toggleBookmark,
  toggleWeak,
  useBookmarks,
  useNotes,
  useRevisionMode,
  useWeak,
} from '../userdata'

// topics that have an animated explainer
const EXPLAINER_FOR: Record<string, string> = {
  'synchronous-asynchronous-event-loop': 'event-loop',
  'promises': 'event-loop',
  'how-react-renders-under-the-hood': 'react-render',
  'react-introduction-virtual-dom': 'react-render',
  'debounce-throttle-memoization-currying': 'debounce-throttle',
}

interface Props {
  topic: Topic
  total: number
  prev?: Topic
  next?: Topic
  sectionId?: string
  learned: boolean
  onToggleLearned: () => void
  tasks: string[]
  onToggleTask: (id: string) => void
}

function Questions({ section, slug, revision }: { section: Section; slug: string; revision: boolean }) {
  const [open, setOpen] = useState<number[]>([])
  const weak = useWeak()
  return (
    <ol className="questions">
      {section.questions!.map((qa, i) => {
        const shown = revision || open.includes(i)
        const id = `${slug}:q:${hash(qa.q)}`
        const isWeak = weak.includes(id)
        return (
          <li key={i} className={`question ${isWeak ? 'question--weak' : ''}`} data-chunk={`${section.id}:q${i}`}>
            <span className="question__q">{qa.q}</span>
            {qa.a && (
              <>
                <span className="question__actions">
                  {!revision && (
                    <button
                      className="question__toggle"
                      aria-expanded={shown}
                      onClick={() => setOpen((o) => (shown ? o.filter((x) => x !== i) : [...o, i]))}
                    >
                      {shown ? 'Hide answer' : 'Show answer'}
                    </button>
                  )}
                  <button
                    className={`weak-btn ${isWeak ? 'weak-btn--on' : ''}`}
                    aria-pressed={isWeak}
                    onClick={() => toggleWeak(id)}
                    title={isWeak ? 'Remove from weak spots' : 'Add to weak spots to practise later'}
                  >
                    {isWeak ? '⚑ In weak spots' : "⚐ I don't know yet"}
                  </button>
                </span>
                {shown && <p className="question__a">{qa.a}</p>}
              </>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function NoteEditor({ noteKey, initial, onClose }: { noteKey: string; initial: string; onClose: () => void }) {
  const [text, setText] = useState(initial)
  return (
    <div className="note-editor">
      <label className="sr-only" htmlFor={`note-${noteKey}`}>
        Your note
      </label>
      <textarea
        id={`note-${noteKey}`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        autoFocus
        placeholder="Your note: an example from your project, what the interviewer asked, a trick to remember…"
      />
      <div className="note-editor__bar">
        <button
          className="btn btn--primary"
          onClick={() => {
            saveNote(noteKey, text)
            onClose()
          }}
        >
          Save note
        </button>
        <button className="btn btn--ghost" onClick={onClose}>
          Cancel
        </button>
        {initial && (
          <button
            className="link-btn note-editor__delete"
            onClick={() => {
              saveNote(noteKey, '')
              onClose()
            }}
          >
            Delete note
          </button>
        )}
      </div>
    </div>
  )
}

function Quiz({ section }: { section: Section }) {
  const [shown, setShown] = useState(false)
  const outputs: string[] = []
  const codeBlocks = section.blocks.flatMap((b) => {
    if (b.type !== 'code') return []
    const kept = b.code
      .split('\n')
      .filter((line) => {
        const m = line.match(/^\s*(?:\/\/|#|--) Output: (.*)$/)
        if (m) outputs.push(m[1])
        return !m
      })
      .join('\n')
    return [{ ...b, code: kept }]
  })
  const explanation = section.blocks.filter((b) => b.type !== 'code')
  const [problem, ...solution] = codeBlocks
  return (
    <>
      {problem && (
        <div className="chunk" data-chunk={`${section.id}:quiz`}>
          <CodeBlock code={problem.code} lang={problem.lang} />
        </div>
      )}
      <p className="quiz__prompt">
        {outputs.length > 0 ? 'What does it print? Decide before you check.' : 'Try it yourself before you check.'}
      </p>
      <button className="btn btn--ghost quiz__toggle" aria-expanded={shown} onClick={() => setShown(!shown)}>
        {shown ? 'Hide answer' : 'Show answer'}
      </button>
      {shown && (
        <div className="quiz__answer">
          {outputs.length > 0 && <p className="quiz__output">{outputs.join(' / ')}</p>}
          {solution.map((b, i) => (
            <CodeBlock key={i} code={b.code} lang={b.lang} />
          ))}
          {explanation.map((b, i) => (
            <div key={i} className="chunk" data-chunk={`${section.id}:x${i}`}>
              <BlockView block={b} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function Practice({
  section,
  slug,
  tasks,
  onToggle,
}: {
  section: Section
  slug: string
  tasks: string[]
  onToggle: (id: string) => void
}) {
  const items = section.blocks.flatMap((b) => (b.type === 'list' ? b.items : []))
  return (
    <ul className="tasks">
      {items.map((item, i) => {
        const id = `${slug}:${i}`
        return (
          <li key={id} data-chunk={`${section.id}:t${i}`}>
            <label className="task">
              <input type="checkbox" checked={tasks.includes(id)} onChange={() => onToggle(id)} />
              <span>{item}</span>
            </label>
          </li>
        )
      })}
    </ul>
  )
}

export function TopicPage({ topic, total, prev, next, sectionId, learned, onToggleLearned, tasks, onToggleTask }: Props) {
  useEffect(() => {
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ block: 'start' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [topic.slug, sectionId])

  const concepts = topic.sections.filter((s) => s.kind === 'concept')
  const revision = useRevisionMode()
  const bookmarks = useBookmarks()
  const notes = useNotes()
  const [editing, setEditing] = useState<string | null>(null)
  useEffect(() => logTopicVisit(topic.slug), [topic.slug])

  // what quick revision mode keeps: definitions everywhere, plus the points of must-know sections
  const revisionBlocks = (s: Section) =>
    s.blocks.filter((b) => b.type === 'definition' || (s.mustKnow && (b.type === 'list' || b.type === 'table')))
  const visibleSections = revision
    ? topic.sections.filter((s) =>
        s.kind === 'questions' ? true : s.kind === 'quiz' || s.kind === 'practice' ? false : revisionBlocks(s).length > 0,
      )
    : topic.sections
  const speech = useSpeech()
  const allChunks = useMemo(() => topicChunks(topic), [topic])
  const cardCount = useMemo(() => cardsFor({ topic: topic.slug }).length, [topic])

  // stop reading when leaving the topic
  useEffect(() => () => stop(), [topic.slug])

  // highlight the part being read, and follow it down the page when reading the whole topic
  useEffect(() => {
    document.querySelectorAll('.is-speaking').forEach((el) => el.classList.remove('is-speaking'))
    if (!speech.key || speech.status === 'idle') return
    const el = document.querySelector(`[data-chunk="${CSS.escape(speech.key)}"]`)
    if (!el) return
    el.classList.add('is-speaking')
    if (speech.scope === 'topic') {
      const r = el.getBoundingClientRect()
      if (r.top < 70 || r.bottom > window.innerHeight - 90) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
  }, [speech.key, speech.status, speech.scope])

  const reading = speech.status !== 'idle'

  return (
    <div className="topic-layout">
      <article className="topic">
        <header className="topic__head">
          <p className="topic__meta">
            <span>Topic {topic.number} of {total}</span>
            <span>{topic.part}</span>
            <span>{topic.minutes} min read</span>
          </p>
          <div data-chunk="intro" className="chunk">
            <h1>{topic.title}</h1>
            {topic.intro.map((p, i) => (
              <p key={i} className="topic__intro">
                {p}
              </p>
            ))}
          </div>
          <div className="topic__tools">
          {supported && (
            <button
              className={`listen ${reading && speech.scope === 'topic' ? 'listen--on' : ''}`}
              onClick={() => (reading && speech.scope === 'topic' ? stop() : play(allChunks, 'topic'))}
            >
              <span aria-hidden="true">{reading && speech.scope === 'topic' ? '■' : '🔊'}</span>
              {reading && speech.scope === 'topic' ? 'Stop listening' : 'Listen to this topic'}
            </button>
          )}
          {cardCount > 0 && (
            <a className="listen" href={`#/flashcards/${topic.slug}`}>
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                <rect x="3" y="6" width="14" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M7 3h12a2 2 0 0 1 2 2v12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Practise {cardCount} flashcards
            </a>
          )}
          {practicalForTopic(topic.slug).map((p) => (
            <a key={p.id} className="listen listen--practical" href={`#/practical/${p.id}`}>
              <span aria-hidden="true">🛠</span>Practical view
            </a>
          ))}
          {EXPLAINER_FOR[topic.slug] && (
            <a className="listen" href={`#/visual/${EXPLAINER_FOR[topic.slug]}`}>
              <span aria-hidden="true">▶</span>See it animated
            </a>
          )}
          <label className={`revision-switch ${revision ? 'revision-switch--on' : ''}`}>
            <input type="checkbox" role="switch" checked={revision} onChange={(e) => setRevisionMode(e.target.checked)} />
            <span className="revision-switch__track" aria-hidden="true" />
            Quick revision
          </label>
          </div>
          {revision && (
            <p className="revision-note">
              Quick revision is on: only definitions, must-know points and interview answers are shown.{' '}
              <button className="link-btn" onClick={() => setRevisionMode(false)}>
                Show everything
              </button>
            </p>
          )}
        </header>

        {visibleSections.map((s) => {
          const noteKey = `${topic.slug}#${s.id}`
          const note = notes[noteKey]
          const marked = bookmarks.includes(noteKey)
          return (
          <section key={s.id} id={s.id} className={`section section--${s.kind}`}>
            <h2 data-chunk={`${s.id}:title`}>
              <a href={`#/${topic.slug}/${s.id}`} className="section__anchor">
                {s.title}
              </a>
              {s.mustKnow && <span className="badge badge--must">Must know</span>}
              {s.modern && <span className="badge">ES6+</span>}
              {supported && (
                <SpeakButton
                  active={reading && speech.section === s.id}
                  label={s.title}
                  onClick={() =>
                    reading && speech.section === s.id
                      ? stop()
                      : speech.scope === 'topic' && reading
                        ? play(allChunks, 'topic', `${s.id}:title`)
                        : play(sectionChunks(s), 'section')
                  }
                />
              )}
              <button
                className={`sec-btn ${marked ? 'sec-btn--on' : ''}`}
                onClick={() => toggleBookmark(noteKey)}
                aria-pressed={marked}
                aria-label={marked ? `Remove bookmark: ${s.title}` : `Bookmark ${s.title}`}
                title={marked ? 'Bookmarked' : 'Bookmark'}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M6 3h12v18l-6-4-6 4z" fill={marked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                className={`sec-btn ${note ? 'sec-btn--on' : ''}`}
                onClick={() => setEditing(editing === noteKey ? null : noteKey)}
                aria-label={note ? `Edit your note on ${s.title}` : `Add a note to ${s.title}`}
                title={note ? 'Edit note' : 'Add note'}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M4 20h4L19 9l-4-4L4 16z M14 6l4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              </button>
            </h2>
            {editing === noteKey ? (
              <NoteEditor noteKey={noteKey} initial={note?.text ?? ''} onClose={() => setEditing(null)} />
            ) : (
              note && (
                <div className="note">
                  <span className="note__label">Your note</span>
                  <p>{note.text}</p>
                </div>
              )
            )}
            {s.kind === 'questions' ? (
              <Questions section={s} slug={topic.slug} revision={revision} />
            ) : s.kind === 'quiz' ? (
              <Quiz key={s.id} section={s} />
            ) : s.kind === 'practice' ? (
              <Practice section={s} slug={topic.slug} tasks={tasks} onToggle={onToggleTask} />
            ) : (
              s.blocks.map((b, i) =>
                revision && !revisionBlocks(s).includes(b) ? null : (
                  <div key={i} className="chunk" data-chunk={`${s.id}:${i}`}>
                    <BlockView block={b} />
                  </div>
                ),
              )
            )}
          </section>
          )
        })}

        <div className={`finish ${learned ? 'finish--done' : ''}`}>
          <div>
            <p className="finish__title">{learned ? 'Marked as learned' : 'Finished this topic?'}</p>
            <p className="finish__sub">
              {learned
                ? 'It shows as done in your list. Unmark it if you want to revise it again.'
                : 'Mark it as learned to track your progress through the guide.'}
            </p>
          </div>
          <button
            className={`btn ${learned ? 'btn--ghost' : 'btn--primary'}`}
            onClick={() => {
              if (!learned) logActivity(2)
              onToggleLearned()
            }}
          >
            {learned ? 'Unmark' : 'Mark as learned'}
          </button>
        </div>

        <nav className="pager" aria-label="Topic navigation">
          {prev ? (
            <a href={`#/${prev.slug}`} className="pager__link">
              <span className="pager__dir">Previous</span>
              <span className="pager__title">{prev.title}</span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a href={`#/${next.slug}`} className="pager__link pager__link--next">
              <span className="pager__dir">Next</span>
              <span className="pager__title">{next.title}</span>
            </a>
          ) : (
            <a href={`#/${topic.tech}`} className="pager__link pager__link--next">
              <span className="pager__dir">All done</span>
              <span className="pager__title">Back to your progress</span>
            </a>
          )}
        </nav>
      </article>

      {reading && <SpeechPlayer sections={topic.sections} />}

      <aside className="toc" aria-label="On this page">
        <p className="toc__title">On this page</p>
        <ul>
          {visibleSections.map((s) => (
            <li key={s.id} className={s.kind !== 'concept' && s.kind !== 'quiz' ? 'toc__extra' : ''}>
              <a href={`#/${topic.slug}/${s.id}`}>{s.title}</a>
            </li>
          ))}
        </ul>
        <p className="toc__count">
          {concepts.length > 0
            ? `${concepts.length} concepts`
            : `${
                topic.sections.filter((s) => s.kind === 'quiz').length ||
                topic.sections.reduce((n, s) => n + (s.questions?.length ?? 0), 0)
              } questions`}
        </p>
      </aside>
    </div>
  )
}
