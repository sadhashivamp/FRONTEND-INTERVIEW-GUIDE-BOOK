import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { EditorView, keymap, lineNumbers, highlightActiveLine, drawSelection } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { javascript } from '@codemirror/lang-javascript'
import { syntaxHighlighting, bracketMatching, indentOnInput } from '@codemirror/language'
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { highlight, theme } from '../playground/editorSetup'
import { CodeBlock } from '../components/Blocks'
import { topics } from '../content'
import { buildProgram } from './harness'
import { runTests, type RunMessage, type TestResult } from './runner'
import { CHALLENGES, loadCode, markSolved, markTried, saveCode, useChallengeStore } from './store'
import type { Challenge, Test } from './types'

// ---------- tiny text renderer: paragraphs, "- " lists, `code`, **bold** ----------
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('`') ? (
      <code key={i}>{part.slice(1, -1)}</code>
    ) : part.startsWith('**') ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}
function Description({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n\s*\n/).map((block, i) => {
        const lines = block.split('\n')
        if (lines.every((l) => l.trim().startsWith('- ')))
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.trim().slice(2))}</li>
              ))}
            </ul>
          )
        return <p key={i}>{inline(block)}</p>
      })}
    </>
  )
}

const show = (v: unknown): string => {
  if (v === undefined) return 'undefined'
  try {
    return JSON.stringify(v, (_k, x) => (Number.isNaN(x) ? 'NaN' : x)).replace(/,(?=[\[{"\d-]|true|false|null)/g, ', ')
  } catch {
    return String(v)
  }
}

type Mode = 'run' | 'submit'
type Row = { test: Test; index: number; result?: TestResult }

export default function ChallengePage({ challenge }: { challenge: Challenge }) {
  const store = useChallengeStore()
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView | null>(null)
  const handle = useRef<{ stop: () => void } | null>(null)
  const [rows, setRows] = useState<Row[] | null>(null)
  const [mode, setMode] = useState<Mode>('run')
  const [running, setRunning] = useState(false)
  const [fatal, setFatal] = useState<string | null>(null)
  const [logs, setLogs] = useState<{ level: string; text: string }[]>([])
  const [tab, setTab] = useState<'tests' | 'console'>('tests')
  const [hints, setHints] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const solved = !!store.solved[challenge.id]
  const index = CHALLENGES.indexOf(challenge)
  const next = CHALLENGES.slice(index + 1).find((c) => !store.solved[c.id]) ?? CHALLENGES[index + 1]
  const topic = challenge.topic ? topics.find((t) => t.slug === challenge.topic) : undefined
  const visible = challenge.tests.filter((t) => !t.hidden)

  const run = useCallback(
    (m: Mode) => {
      const code = view.current?.state.doc.toString() ?? ''
      handle.current?.stop()
      const tests = m === 'run' ? challenge.tests.filter((t) => !t.hidden) : challenge.tests
      const list: Row[] = tests.map((test) => ({ test, index: challenge.tests.indexOf(test) }))
      setMode(m)
      setRows(list)
      setFatal(null)
      setLogs([])
      setRunning(true)
      setTab('tests')
      markTried(challenge.id)
      const results: (TestResult | undefined)[] = []
      handle.current = runTests(buildProgram(code, tests), (msg: RunMessage) => {
        if (msg.type === 'result') {
          results[msg.index] = msg.result
          setRows(list.map((r, i) => ({ ...r, result: results[i] })))
        } else if (msg.type === 'log') {
          setLogs((l) => [...l, { level: msg.level, text: msg.text }])
        } else if (msg.type === 'fatal') {
          setFatal(msg.error)
          setRunning(false)
        } else if (msg.type === 'done') {
          setRunning(false)
          if (m === 'submit' && results.length === tests.length && results.every((r) => r?.pass)) markSolved(challenge.id)
        }
      })
    },
    [challenge],
  )
  const runRef = useRef(run)
  runRef.current = run

  useEffect(() => {
    if (!host.current) return
    const state = EditorState.create({
      doc: loadCode(challenge),
      extensions: [
        lineNumbers(),
        history(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        highlightActiveLine(),
        javascript(),
        syntaxHighlighting(highlight),
        theme,
        EditorView.lineWrapping,
        keymap.of([
          { key: 'Mod-Enter', run: () => (runRef.current('run'), true) },
          { key: 'Shift-Mod-Enter', run: () => (runRef.current('submit'), true) },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...historyKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) saveCode(challenge.id, u.state.doc.toString())
        }),
        EditorView.contentAttributes.of({ 'aria-label': `Code for ${challenge.title}` }),
      ],
    })
    view.current = new EditorView({ state, parent: host.current })
    setRows(null)
    setFatal(null)
    setLogs([])
    setHints(0)
    setShowSolution(false)
    return () => {
      handle.current?.stop()
      view.current?.destroy()
    }
  }, [challenge])

  const resetCode = () => {
    if (!confirm('Replace your code with the starter code?')) return
    const v = view.current
    if (!v) return
    v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: challenge.starter } })
  }

  const passed = rows?.filter((r) => r.result?.pass).length ?? 0
  const finished = !!rows && !running && !fatal && rows.every((r) => r.result)
  const allPass = finished && passed === rows!.length

  return (
    <div className="chp">
      <div className="chp__top">
        <a className="btn btn--ghost fc-exit" href="#/challenges">
          ← All challenges
        </a>
        <span className="fc-count">
          {index + 1} of {CHALLENGES.length}
        </span>
      </div>

      <div className="chp__grid">
        <section className="chp__problem" aria-label="Problem">
          <div className="chp__meta">
            <span className={`ch-diff ch-diff--${challenge.difficulty.toLowerCase()}`}>{challenge.difficulty}</span>
            <span className="ch-row__tags">{challenge.group === 'frontend' ? 'Frontend JS' : 'DSA'}, {challenge.tags.join(', ')}</span>
            {solved && <span className="chp__solved">✓ Solved</span>}
          </div>
          <h1 className="chp__title">{challenge.title}</h1>
          <div className="chp__desc">
            <Description text={challenge.description} />
          </div>

          <h2 className="chp__h">Examples</h2>
          <ul className="chp__examples">
            {visible.map((t, i) => (
              <li key={i}>
                <code className="chp__call">{t.call}</code>
                <span className="chp__arrow">{t.throws ? `throws ${t.throws}` : `→ ${show(t.expected)}`}</span>
              </li>
            ))}
          </ul>
          <p className="chp__hidden-note">
            Submit also runs {challenge.tests.length - visible.length} hidden test{challenge.tests.length - visible.length === 1 ? '' : 's'} with edge cases.
          </p>

          <h2 className="chp__h">Hints</h2>
          {challenge.hints.slice(0, hints).map((h, i) => (
            <p key={i} className="chp__hint">
              <strong>Hint {i + 1}.</strong> {inline(h)}
            </p>
          ))}
          {hints < challenge.hints.length ? (
            <button className="btn btn--ghost" onClick={() => setHints(hints + 1)}>
              Show hint {hints + 1} of {challenge.hints.length}
            </button>
          ) : (
            <p className="chp__muted">No more hints.</p>
          )}

          <h2 className="chp__h">Solution</h2>
          {showSolution ? (
            <>
              <CodeBlock code={challenge.solution} lang="js" />
              <p className="chp__complexity">
                <strong>Complexity:</strong> {challenge.complexity}
              </p>
            </>
          ) : (
            <button
              className="btn btn--ghost"
              onClick={() => {
                if (solved || confirm("You haven't solved this yet. Try one more hint first? Press OK to see the solution anyway.")) setShowSolution(true)
              }}
            >
              {solved ? 'See the model solution' : 'Show solution'}
            </button>
          )}
          {topic && (
            <p className="chp__muted chp__topic">
              Revise the concept: <a href={`#/${topic.slug}`}>{topic.title}</a>
            </p>
          )}
        </section>

        <section className="chp__work" aria-label="Your code">
          <div className="chp__editor playground__editor" ref={host} />
          <div className="chp__bar">
            <button className="btn btn--ghost" onClick={() => run('run')} disabled={running}>
              ▶ Run tests
            </button>
            <button className="btn btn--primary" onClick={() => run('submit')} disabled={running}>
              Submit
            </button>
            {running && (
              <button className="link-btn" onClick={() => (handle.current?.stop(), setRunning(false), setFatal('Stopped.'))}>
                Stop
              </button>
            )}
            <button className="link-btn chp__reset" onClick={resetCode}>
              Reset code
            </button>
          </div>

          <div className="chp__results" aria-live="polite">
            <div className="chp__tabs" role="tablist">
              <button role="tab" aria-selected={tab === 'tests'} className={tab === 'tests' ? 'on' : ''} onClick={() => setTab('tests')}>
                Tests
              </button>
              <button role="tab" aria-selected={tab === 'console'} className={tab === 'console' ? 'on' : ''} onClick={() => setTab('console')}>
                Console{logs.length ? ` (${logs.length})` : ''}
              </button>
            </div>

            {tab === 'console' ? (
              <div className="playground__logs chp__logs">
                {logs.length === 0 && <p className="playground__empty">console.log output from your code shows here.</p>}
                {logs.map((l, i) => (
                  <pre key={i} className={`log log--${l.level}`}>
                    {l.text}
                  </pre>
                ))}
              </div>
            ) : !rows ? (
              <p className="chp__muted chp__pad">
                Press <strong>Run tests</strong> to check the examples, then <strong>Submit</strong> to run every test. Shortcuts: Ctrl/Cmd + Enter runs,
                Ctrl/Cmd + Shift + Enter submits.
              </p>
            ) : (
              <div className="chp__pad">
                {fatal && <pre className="chp__fatal">{fatal}</pre>}
                {finished && (
                  <div className={`chp__verdict ${allPass ? 'chp__verdict--ok' : 'chp__verdict--bad'}`}>
                    {allPass
                      ? mode === 'submit'
                        ? `Accepted. All ${rows.length} tests passed, including the hidden ones.`
                        : `All ${rows.length} example tests passed. Now press Submit to run the hidden tests.`
                      : `${passed} of ${rows.length} tests passed.`}
                    {allPass && mode === 'submit' && next && (
                      <a className="btn btn--primary chp__next" href={`#/challenges/${next.id}`}>
                        Next: {next.title}
                      </a>
                    )}
                  </div>
                )}
                {running && <p className="chp__muted">Running {rows.length} tests…</p>}
                <ol className="chp__tests">
                  {rows.map((r, i) => {
                    const res = r.result
                    const label = r.test.hidden ? `Hidden test ${i + 1}` : `Test ${i + 1}`
                    return (
                      <li key={i} className={`chp__test ${res ? (res.pass ? 'chp__test--pass' : 'chp__test--fail') : ''}`}>
                        <div className="chp__test-head">
                          <span className="chp__icon" aria-hidden="true">
                            {!res ? '…' : res.pass ? '✓' : '✗'}
                          </span>
                          <span>{label}</span>
                          {res && <span className="chp__ms">{Math.round(res.ms)} ms</span>}
                        </div>
                        {res && (!res.pass || !r.test.hidden) && (
                          <dl className="chp__detail">
                            <dt>Input</dt>
                            <dd>
                              <code>{r.test.call}</code>
                            </dd>
                            <dt>Expected</dt>
                            <dd>
                              <code>{r.test.throws ? `throws ${r.test.throws}` : show(r.test.expected)}</code>
                            </dd>
                            <dt>Got</dt>
                            <dd>
                              <code>{res.error ? res.error : res.threw ? `threw ${res.threw}` : res.got ?? ''}</code>
                            </dd>
                          </dl>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
