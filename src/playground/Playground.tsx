import { useCallback, useEffect, useRef, useState } from 'react'
import { EditorView, keymap, lineNumbers, highlightActiveLine, drawSelection } from '@codemirror/view'
import { EditorState } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { javascript } from '@codemirror/lang-javascript'
import { syntaxHighlighting, HighlightStyle, bracketMatching, indentOnInput } from '@codemirror/language'
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { tags } from '@lezer/highlight'
import { runCode, type LogLine, type RunHandle } from './runner'
import { EXAMPLES, STARTER } from './examples'

const STORAGE_KEY = 'fig-playground-code'
export const HANDOFF_KEY = 'fig-playground-handoff'

// colours come from the same CSS variables as the code blocks on topic pages
const highlight = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.moduleKeyword, tags.operatorKeyword], color: 'var(--sh-keyword)' },
  { tag: [tags.string, tags.special(tags.string), tags.regexp], color: 'var(--sh-string)' },
  { tag: [tags.number, tags.bool, tags.null, tags.atom], color: 'var(--sh-class)' },
  { tag: tags.comment, color: 'var(--sh-comment)', fontStyle: 'italic' },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: 'var(--sh-property)' },
  { tag: [tags.className, tags.typeName], color: 'var(--sh-class)' },
  { tag: [tags.propertyName], color: 'var(--sh-identifier)' },
  { tag: [tags.operator, tags.punctuation, tags.bracket], color: 'var(--sh-sign)' },
])

const theme = EditorView.theme({
  '&': { height: '100%', fontSize: '14.5px', background: 'var(--code-bg)', color: 'var(--ink)' },
  '.cm-scroller': { fontFamily: "'JetBrains Mono', ui-monospace, monospace", lineHeight: '1.6' },
  '.cm-content': { padding: '14px 0', caretColor: 'var(--ink)' },
  '.cm-gutters': { background: 'transparent', border: 'none', color: 'var(--muted)', paddingLeft: '6px' },
  '.cm-activeLine': { background: 'color-mix(in srgb, var(--ink) 5%, transparent)' },
  '.cm-activeLineGutter': { background: 'transparent', color: 'var(--ink)' },
  '&.cm-focused': { outline: 'none' },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground': {
    background: 'color-mix(in srgb, var(--focus) 25%, transparent) !important',
  },
  '.cm-cursor': { borderLeftColor: 'var(--ink)', borderLeftWidth: '2px' },
  '.cm-matchingBracket': { background: 'color-mix(in srgb, var(--done) 22%, transparent)', outline: 'none' },
})

function loadInitialCode() {
  try {
    const handoff = localStorage.getItem(HANDOFF_KEY)
    if (handoff) {
      localStorage.removeItem(HANDOFF_KEY)
      return handoff
    }
    return localStorage.getItem(STORAGE_KEY) ?? STARTER
  } catch {
    return STARTER
  }
}

export default function Playground() {
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView | null>(null)
  const running = useRef<RunHandle | null>(null)
  const [logs, setLogs] = useState<LogLine[]>([])
  const [status, setStatus] = useState<'idle' | 'running'>('idle')
  const [ms, setMs] = useState<number | null>(null)
  const runRef = useRef<() => void>(() => {})

  const run = useCallback(() => {
    const code = view.current?.state.doc.toString() ?? ''
    running.current?.stop()
    setLogs([])
    setMs(null)
    setStatus('running')
    const start = performance.now()
    running.current = runCode(
      code,
      (line) =>
        setLogs((prev) => {
          if (prev.length > 1000) return prev
          const next = [...prev, line]
          if (line.level === 'error' && /\b(document|window|alert) is not defined/.test(line.text))
            next.push({ level: 'system', text: 'This editor runs plain JavaScript, so browser page APIs like document, window and alert are not available.' })
          return next
        }),
      () => setLogs([]),
      (reason) => {
        setStatus('idle')
        setMs(Math.round(performance.now() - start))
        if (reason === 'timeout')
          setLogs((prev) => [
            ...prev,
            {
              level: 'system',
              text: 'Stopped after 6 seconds: an endless loop or a timer that never stops (like setInterval) kept the code running.',
            },
          ])
        if (reason === 'stopped') setLogs((prev) => [...prev, { level: 'system', text: 'Stopped.' }])
        running.current = null
      },
    )
  }, [])
  runRef.current = run

  useEffect(() => {
    if (!host.current) return
    const state = EditorState.create({
      doc: loadInitialCode(),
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
          { key: 'Mod-Enter', run: () => (runRef.current(), true) },
          { key: 'Shift-Enter', run: () => (runRef.current(), true) },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...historyKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) {
            try {
              localStorage.setItem(STORAGE_KEY, u.state.doc.toString())
            } catch {
              /* storage full or blocked */
            }
          }
        }),
        EditorView.contentAttributes.of({ 'aria-label': 'JavaScript code editor' }),
      ],
    })
    view.current = new EditorView({ state, parent: host.current })
    run()
    return () => {
      running.current?.stop()
      view.current?.destroy()
    }
  }, [run])

  const setCode = (code: string) => {
    const v = view.current
    if (!v) return
    v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: code } })
    v.focus()
  }

  return (
    <div className="playground">
      <header className="playground__head">
        <div>
          <h1 className="playground__title">JavaScript Editor</h1>
          <p className="playground__lede">
            Write and run JavaScript right here. Your code is saved in this browser. Press Ctrl/Cmd + Enter to run.
          </p>
        </div>
      </header>

      <div className="playground__bar">
        {status === 'running' ? (
          <button className="btn btn--primary" onClick={() => running.current?.stop()}>
            Stop
          </button>
        ) : (
          <button className="btn btn--primary" onClick={run}>
            ▶ Run
          </button>
        )}
        <label className="playground__select">
          <span className="sr-only">Load an example</span>
          <select
            value=""
            onChange={(e) => {
              const ex = EXAMPLES.find((x) => x.name === e.target.value)
              if (ex) setCode(ex.code)
            }}
          >
            <option value="" disabled>
              Load an example…
            </option>
            {EXAMPLES.map((ex) => (
              <option key={ex.name} value={ex.name}>
                {ex.name}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn--ghost" onClick={() => setCode('')}>
          New
        </button>
      </div>

      <div className="playground__panes">
        <div className="playground__editor" ref={host} />
        <section className="playground__console" aria-label="Console output" aria-live="polite">
          <div className="playground__console-head">
            <span>Console</span>
            <span className="playground__meta">
              {status === 'running' ? 'Running…' : ms !== null ? `Done in ${ms} ms` : ''}
            </span>
            <button className="playground__clear" onClick={() => setLogs([])}>
              Clear
            </button>
          </div>
          <div className="playground__logs">
            {logs.length === 0 && status === 'idle' && (
              <p className="playground__empty">No output. Use console.log() to print values.</p>
            )}
            {logs.map((l, i) => (
              <pre key={i} className={`log log--${l.level}`}>
                {l.text}
              </pre>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
