import { useCallback, useEffect, useRef, useState } from 'react'
import { EditorView, keymap, lineNumbers, highlightActiveLine, drawSelection } from '@codemirror/view'
import { EditorState, type Extension } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { javascript } from '@codemirror/lang-javascript'
import { css as cssLang } from '@codemirror/lang-css'
import { syntaxHighlighting, bracketMatching, indentOnInput } from '@codemirror/language'
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { highlight, theme } from './editorSetup'
import { buildPreview, compile } from './reactPreview'
import { prepareSnippet } from './reactCheck'
import { REACT_EXAMPLES, REACT_STARTER } from './reactExamples'
import type { LogLine } from './runner'

const STORAGE_KEY = 'fig-react-playground'
export const REACT_HANDOFF_KEY = 'fig-react-handoff'

type FileName = 'App.jsx' | 'styles.css'
type Files = Record<FileName, string>

function loadInitialFiles(): Files {
  const fallback = { 'App.jsx': REACT_STARTER.app, 'styles.css': REACT_STARTER.css }
  try {
    const handoff = localStorage.getItem(REACT_HANDOFF_KEY)
    if (handoff) {
      localStorage.removeItem(REACT_HANDOFF_KEY)
      return { 'App.jsx': prepareSnippet(handoff), 'styles.css': REACT_STARTER.css }
    }
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<Files>
      if (typeof parsed['App.jsx'] === 'string' && typeof parsed['styles.css'] === 'string') return parsed as Files
    }
  } catch {
    /* blocked storage or bad JSON */
  }
  return fallback
}

export default function ReactPlayground() {
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView | null>(null)
  const states = useRef<Partial<Record<FileName, EditorState>>>({})
  const files = useRef<Files>(loadInitialFiles())
  const frame = useRef<HTMLIFrameElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const [active, setActive] = useState<FileName>('App.jsx')
  const [logs, setLogs] = useState<LogLine[]>([])
  const [compileError, setCompileError] = useState<string | null>(null)
  const [autoRun, setAutoRun] = useState(true)
  const autoRunRef = useRef(autoRun)
  autoRunRef.current = autoRun
  const [srcDoc, setSrcDoc] = useState('')

  const run = useCallback(() => {
    window.clearTimeout(timer.current)
    const result = compile(files.current['App.jsx'])
    if (!result.ok) {
      setCompileError(result.error)
      return // keep the last working preview on screen
    }
    setCompileError(null)
    setLogs([])
    // a tiny change makes React re-mount the iframe even if the code is the same
    setSrcDoc(buildPreview(result.code, files.current['styles.css']) + `<!-- ${Date.now()} -->`)
  }, [])
  const runRef = useRef(run)
  runRef.current = run

  const makeState = useCallback((name: FileName, doc: string) => {
    const lang: Extension = name === 'styles.css' ? cssLang() : javascript({ jsx: true, typescript: true })
    return EditorState.create({
      doc,
      extensions: [
        lineNumbers(),
        history(),
        drawSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        highlightActiveLine(),
        lang,
        syntaxHighlighting(highlight),
        theme,
        EditorView.lineWrapping,
        keymap.of([
          { key: 'Mod-Enter', run: () => (runRef.current(), true) },
          { key: 'Shift-Enter', run: () => (runRef.current(), true) },
          { key: 'Mod-s', run: () => (runRef.current(), true) },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...historyKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((u) => {
          if (!u.docChanged) return
          files.current = { ...files.current, [name]: u.state.doc.toString() }
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(files.current))
          } catch {
            /* storage full or blocked */
          }
          if (autoRunRef.current) {
            window.clearTimeout(timer.current)
            timer.current = window.setTimeout(() => runRef.current(), 600)
          }
        }),
        EditorView.contentAttributes.of({ 'aria-label': `${name} code editor` }),
      ],
    })
  }, [])

  useEffect(() => {
    if (!host.current) return
    states.current['App.jsx'] = makeState('App.jsx', files.current['App.jsx'])
    states.current['styles.css'] = makeState('styles.css', files.current['styles.css'])
    view.current = new EditorView({ state: states.current['App.jsx'], parent: host.current })
    run()
    return () => {
      window.clearTimeout(timer.current)
      view.current?.destroy()
    }
  }, [makeState, run])

  // console messages from the preview frame
  useEffect(() => {
    function onMessage(e: MessageEvent) {
      if (!frame.current || e.source !== frame.current.contentWindow) return
      const d = e.data as { __fig?: boolean; type?: string; level?: LogLine['level']; text?: string }
      if (!d || !d.__fig) return
      if (d.type === 'clear') setLogs([])
      else if (d.type === 'log' && typeof d.text === 'string')
        setLogs((prev) => (prev.length > 500 ? prev : [...prev, { level: d.level ?? 'log', text: d.text! }]))
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  const switchTab = (name: FileName) => {
    const v = view.current
    if (!v || name === active) return
    states.current[active] = v.state
    v.setState(states.current[name]!)
    setActive(name)
  }

  const loadFiles = (next: Files) => {
    const v = view.current
    if (!v) return
    files.current = next
    states.current['App.jsx'] = makeState('App.jsx', next['App.jsx'])
    states.current['styles.css'] = makeState('styles.css', next['styles.css'])
    v.setState(states.current[active]!)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* ignore */
    }
    run()
  }

  return (
    <div className="playground">
      <header className="playground__head">
        <div>
          <h1 className="playground__title">React Editor</h1>
          <p className="playground__lede">
            Write a React component and see it live. You can import React hooks; other npm packages aren't available. Your code is saved in this browser.
          </p>
        </div>
      </header>

      <div className="playground__bar">
        <button className="btn btn--primary" onClick={run}>
          ▶ Run
        </button>
        <label className="playground__toggle">
          <input type="checkbox" checked={autoRun} onChange={(e) => setAutoRun(e.target.checked)} /> Update as I type
        </label>
        <label className="playground__select">
          <span className="sr-only">Load an example</span>
          <select
            value=""
            onChange={(e) => {
              const ex = REACT_EXAMPLES.find((x) => x.name === e.target.value)
              if (ex) loadFiles({ 'App.jsx': ex.app, 'styles.css': ex.css })
            }}
          >
            <option value="" disabled>
              Load an example…
            </option>
            {REACT_EXAMPLES.map((ex) => (
              <option key={ex.name} value={ex.name}>
                {ex.name}
              </option>
            ))}
          </select>
        </label>
        <button
          className="btn btn--ghost"
          onClick={() =>
            loadFiles({
              'App.jsx': 'export default function App() {\n  return <h1>Hello React</h1>;\n}\n',
              'styles.css': '',
            })
          }
        >
          New
        </button>
      </div>

      <div className="rplay">
        <div className="rplay__code">
          <div className="rplay__tabs" role="tablist" aria-label="Files">
            {(['App.jsx', 'styles.css'] as FileName[]).map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={active === f}
                className={`rplay__tab ${active === f ? 'rplay__tab--active' : ''}`}
                onClick={() => switchTab(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="playground__editor rplay__editor" ref={host} />
        </div>

        <div className="rplay__side">
          <section className="rplay__preview" aria-label="Preview">
            <div className="playground__console-head">
              <span>Preview</span>
            </div>
            {compileError && (
              <pre className="rplay__compile" role="alert">
                {compileError}
              </pre>
            )}
            <iframe
              ref={frame}
              title="Preview of your React component"
              className="rplay__frame"
              sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
              srcDoc={srcDoc}
            />
          </section>

          <section className="playground__console rplay__console" aria-label="Console output" aria-live="polite">
            <div className="playground__console-head">
              <span>Console</span>
              <span className="playground__meta" />
              <button className="playground__clear" onClick={() => setLogs([])}>
                Clear
              </button>
            </div>
            <div className="playground__logs">
              {logs.length === 0 && <p className="playground__empty">No output. Use console.log() to print values.</p>}
              {logs.map((l, i) => (
                <pre key={i} className={`log log--${l.level}`}>
                  {l.text}
                </pre>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
