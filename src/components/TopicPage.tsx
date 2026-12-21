import { useEffect, useMemo, useState } from 'react'
import type { Section, Topic } from '../content'
import { BlockView, CodeBlock } from './Blocks'
import { play, sectionChunks, stop, supported, topicChunks, useSpeech } from '../speech'
import { SpeakButton, SpeechPlayer } from './SpeechPlayer'
import { cardsFor } from '../cards'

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

function Questions({ section }: { section: Section }) {
  const [open, setOpen] = useState<number[]>([])
  return (
    <ol className="questions">
      {section.questions!.map((qa, i) => {
        const shown = open.includes(i)
        return (
          <li key={i} className="question" data-chunk={`${section.id}:q${i}`}>
            <span className="question__q">{qa.q}</span>
            {qa.a && (
              <>
                <button
                  className="question__toggle"
                  aria-expanded={shown}
                  onClick={() => setOpen((o) => (shown ? o.filter((x) => x !== i) : [...o, i]))}
                >
                  {shown ? 'Hide answer' : 'Show answer'}
                </button>
                {shown && <p className="question__a">{qa.a}</p>}
              </>
            )}
          </li>
        )
      })}
    </ol>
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
          </div>
        </header>

        {topic.sections.map((s) => (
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
            </h2>
            {s.kind === 'questions' ? (
              <Questions section={s} />
            ) : s.kind === 'quiz' ? (
              <Quiz key={s.id} section={s} />
            ) : s.kind === 'practice' ? (
              <Practice section={s} slug={topic.slug} tasks={tasks} onToggle={onToggleTask} />
            ) : (
              s.blocks.map((b, i) => (
                <div key={i} className="chunk" data-chunk={`${s.id}:${i}`}>
                  <BlockView block={b} />
                </div>
              ))
            )}
          </section>
        ))}

        <div className={`finish ${learned ? 'finish--done' : ''}`}>
          <div>
            <p className="finish__title">{learned ? 'Marked as learned' : 'Finished this topic?'}</p>
            <p className="finish__sub">
              {learned
                ? 'It shows as done in your list. Unmark it if you want to revise it again.'
                : 'Mark it as learned to track your progress through the guide.'}
            </p>
          </div>
          <button className={`btn ${learned ? 'btn--ghost' : 'btn--primary'}`} onClick={onToggleLearned}>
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
          {topic.sections.map((s) => (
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
