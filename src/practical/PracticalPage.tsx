import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { techById, topics, type TechId } from '../content'
import { CodeBlock } from '../components/Blocks'
import { PRACTICALS, type FlowNode, type PBlock } from './practical'
import { logActivity } from '../userdata'

// `code` and **bold** inside text
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code key={i} className="inline-code">
        {part.slice(1, -1)}
      </code>
    ) : part.startsWith('**') ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

// ---------- flow diagram you can play step by step ----------
function Flow({ nodes }: { nodes: FlowNode[] }) {
  const [active, setActive] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    if (active !== null && active >= nodes.length - 1) {
      setPlaying(false)
      return
    }
    const id = setTimeout(() => setActive((a) => (a === null ? 0 : a + 1)), active === null ? 50 : 2200)
    return () => clearTimeout(id)
  }, [playing, active, nodes.length])

  const note = active !== null ? nodes[active].note : null

  return (
    <div className="pv-flow">
      <div className="pv-flow__bar">
        <button
          className="btn btn--primary"
          onClick={() => {
            if (playing) return setPlaying(false)
            if (active !== null && active >= nodes.length - 1) setActive(null)
            setPlaying(true)
          }}
        >
          {playing ? '❚❚ Pause' : active !== null && active >= nodes.length - 1 ? '↺ Play again' : '▶ Play the flow'}
        </button>
        <button className="btn btn--ghost" onClick={() => setActive((a) => (a === null ? 0 : Math.max(0, a - 1)))} disabled={active === null || active === 0}>
          ← Back
        </button>
        <button className="btn btn--ghost" onClick={() => setActive((a) => (a === null ? 0 : Math.min(nodes.length - 1, a + 1)))} disabled={active !== null && active >= nodes.length - 1}>
          Next →
        </button>
        <span className="pv-flow__hint">Tap any box to see what happens there.</span>
      </div>
      <ol className="pv-flow__list">
        {nodes.map((n, i) => (
          <li key={i} className="pv-flow__item">
            {i > 0 && (
              <span className={`pv-arrow ${active !== null && i <= active ? 'pv-arrow--on' : ''}`} aria-hidden="true">
                ↓
              </span>
            )}
            {n.kind === 'step' ? (
              <button
                className={`pv-node pv-node--${n.tone} ${active === i ? 'pv-node--active' : ''} ${active !== null && i < active ? 'pv-node--past' : ''}`}
                onClick={() => {
                  setPlaying(false)
                  setActive(i)
                }}
                aria-pressed={active === i}
              >
                <span className="pv-node__title">{n.title}</span>
                {n.sub && <span className="pv-node__sub">{n.sub}</span>}
              </button>
            ) : (
              <div className={`pv-branch ${active === i ? 'pv-branch--active' : ''}`}>
                {n.options.map((o, j) => (
                  <button
                    key={j}
                    className={`pv-node pv-node--opt pv-node--${o.tone} ${active === i ? 'pv-node--active' : ''}`}
                    onClick={() => {
                      setPlaying(false)
                      setActive(i)
                    }}
                  >
                    <span className={`pv-node__label pv-node__label--${o.tone}`}>{o.label}</span>
                    <span className="pv-node__title">{o.title}</span>
                    {o.sub && <span className="pv-node__sub">{o.sub}</span>}
                  </button>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
      <p className="pv-flow__note" aria-live="polite">
        {active === null ? (
          <>Press <strong>Play the flow</strong> to walk through it one step at a time.</>
        ) : (
          <>
            <strong>
              Step {active + 1} of {nodes.length}.
            </strong>{' '}
            {note ? inline(note) : null}
          </>
        )}
      </p>
    </div>
  )
}

function Block({ b, runnable }: { b: PBlock; runnable: boolean }) {
  switch (b.type) {
    case 'p':
      return <p className="pv-p">{inline(b.text)}</p>
    case 'h':
      return <h3 className="pv-h">{inline(b.text)}</h3>
    case 'list':
      return b.ordered ? (
        <ol className="pv-list">
          {b.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ol>
      ) : (
        <ul className="pv-list">
          {b.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ul>
      )
    case 'code':
      return <CodeBlock code={b.code} lang={b.lang} noRun={!runnable} />
    case 'flow':
      return <Flow nodes={b.nodes} />
    case 'quote':
      return <blockquote className="pv-quote">{inline(b.text)}</blockquote>
  }
}

const topicBySlug = new Map(topics.map((t) => [t.slug, t]))

export function PracticalList() {
  const groups = [...new Set(PRACTICALS.map((p) => p.tech))]
  return (
    <div className="hub">
      <header className="hub__page-head">
        <h1>Practical views</h1>
        <p>
          Each concept as a real feature you'd build at work: where you see it, the flow step by step, the code, the common mistakes, and how to explain
          it in an interview.
        </p>
      </header>
      {groups.map((g) => {
        const tech = techById(g as TechId)
        return (
          <section key={g} className="hub__section">
            <div className="hub__head">
              <h2>{tech.name}</h2>
            </div>
            <div className="pv-grid">
              {PRACTICALS.filter((p) => p.tech === g).map((p) => (
                <a key={p.id} href={`#/practical/${p.id}`} className="pv-card">
                  <span className="fc-tag" style={{ background: tech.badge.bg, color: tech.badge.fg }}>
                    {tech.label}
                  </span>
                  <span className="pv-card__title">{p.title}</span>
                  <span className="pv-card__sum">{p.summary}</span>
                  <span className="pv-card__meta">{p.minutes} min · Open ▶</span>
                </a>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export function PracticalPage({ id }: { id: string }) {
  const p = PRACTICALS.find((x) => x.id === id)
  useEffect(() => {
    if (p) logActivity(1)
    window.scrollTo(0, 0)
  }, [p])
  if (!p)
    return (
      <div className="hub">
        <p>
          This practical view doesn't exist. <a href="#/practical">See all practical views</a>
        </p>
      </div>
    )
  const tech = techById(p.tech as TechId)
  const topic = topicBySlug.get(p.topic)
  const index = PRACTICALS.indexOf(p)
  const next = PRACTICALS[index + 1]
  return (
    <article className="pv">
      <a className="btn btn--ghost fc-exit" href="#/practical">
        ← All practical views
      </a>
      <header className="pv__head">
        <p className="pv__meta">
          <span className="fc-tag" style={{ background: tech.badge.bg, color: tech.badge.fg }}>
            {tech.label}
          </span>
          Practical view · {p.minutes} min
        </p>
        <h1>{p.title}</h1>
        <p className="pv__sum">{p.summary}</p>
        {topic && (
          <p className="pv__topic">
            Theory first? Read <a href={`#/${topic.slug}`}>{topic.title}</a>
          </p>
        )}
      </header>
      {p.sections.map((s, i) => (
        <section key={i} className="pv-section">
          <h2>
            <span className="pv-section__n">{i + 1}.</span> {s.title}
          </h2>
          {s.blocks.map((b, j) => (
            <Block key={j} b={b} runnable={/^try it/i.test(s.title)} />
          ))}
        </section>
      ))}
      <footer className="pv__foot">
        {topic && (
          <a className="btn btn--ghost" href={`#/${topic.slug}`}>
            Back to the topic
          </a>
        )}
        {next && (
          <a className="btn btn--primary" href={`#/practical/${next.id}`}>
            Next: {next.title} →
          </a>
        )}
      </footer>
    </article>
  )
}
