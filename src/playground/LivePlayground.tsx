import { useCallback, useEffect, useRef, useState } from 'react'
import { EditorView, keymap, lineNumbers, highlightActiveLine, drawSelection } from '@codemirror/view'
import { EditorState, type Extension } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { syntaxHighlighting, bracketMatching, indentOnInput } from '@codemirror/language'
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { highlight, theme } from './editorSetup'
import type { LogLine } from './runner'

export type FileSpec = { name: string; language: () => Extension }
export type Files = Record<string, string>
export type BuildResult = { ok: true; doc: string } | { ok: false; error: string }
export type Example = { name: string; files: Files }

type Props = {
  title: string
  lede: string
  files: FileSpec[]
  storageKey: string
  handoffKey: string
  examples: Example[]
  emptyFiles: Files
  build: (files: Files) => BuildResult
  fromHandoff: (code: string) => Files
}

function loadInitial(p: Props): Files {
  const fallback = p.examples[0].files
  try {
    const handoff = localStorage.getItem(p.handoffKey)
    if (handoff) {
      localStorage.removeItem(p.handoffKey)
      return p.fromHandoff(handoff)
    }
    const saved = localStorage.getItem(p.storageKey)
    if (saved) {
      const parsed = JSON.parse(saved) as Files
      if (p.files.every((f) => typeof parsed[f.name] === 'string')) return parsed
    }
  } catch {
    /* blocked storage or bad JSON */
  }
  return fallback
}

export default function LivePlayground(props: Props) {
  const { title, lede, files: specs, storageKey, examples, emptyFiles, build } = props
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView | null>(null)
  const states = useRef<Record<string, EditorState>>({})
  const files = useRef<Files>(loadInitial(props))
  const frame = useRef<HTMLIFrameElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const [active, setActive] = useState(specs[0].name)
  const activeRef = useRef(active)
  activeRef.current = active
  const [logs, setLogs] = useState<LogLine[]>([])
  const [buildError, setBuildError] = useState<string | null>(null)
  const [autoRun, setAutoRun] = useState(true)
  const autoRunRef = useRef(autoRun)
  autoRunRef.current = autoRun
  const [srcDoc, setSrcDoc] = useState('')

  const run = useCallback(() => {
    window.clearTimeout(timer.current)
    const result = build(files.current)
    if (!result.ok) {
      setBuildError(result.error)
      return // keep the last working preview on screen
    }
    setBuildError(null)
    setLogs([])
    // a tiny change makes React reload the iframe even if the code is the same
    setSrcDoc(result.doc + `<!-- ${Date.now()} -->`)
  }, [build])
  const runRef = useRef(run)
  runRef.current = run

  const save = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(files.current))
    } catch {
      /* storage full or blocked */
    }
  }

  const makeState = useCallback(
    (spec: FileSpec, doc: string) =>
      EditorState.create({
        doc,
        extensions: [
          lineNumbers(),
          history(),
          drawSelection(),
          indentOnInput(),
          bracketMatching(),
          closeBrackets(),
          highlightActiveLine(),
          spec.language(),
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
            files.current = { ...files.current, [spec.name]: u.state.doc.toString() }
            save()
            if (autoRunRef.current) {
              window.clearTimeout(timer.current)
              timer.current = window.setTimeout(() => runRef.current(), 600)
            }
          }),
          EditorView.contentAttributes.of({ 'aria-label': `${spec.name} code editor` }),
        ],
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  const resetStates = useCallback(() => {
    for (const spec of specs) states.current[spec.name] = makeState(spec, files.current[spec.name] ?? '')
  }, [specs, makeState])

  useEffect(() => {
    if (!host.current) return
    resetStates()
    view.current = new EditorView({ state: states.current[specs[0].name], parent: host.current })
    run()
    return () => {
      window.clearTimeout(timer.current)
      view.current?.destroy()
    }
  }, [resetStates, run, specs])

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

  const switchTab = (name: string) => {
    const v = view.current
    if (!v || name === active) return
    states.current[active] = v.state
    v.setState(states.current[name])
    setActive(name)
  }

  const loadFiles = (next: Files) => {
    const v = view.current
    if (!v) return
    files.current = { ...next }
    resetStates()
    v.setState(states.current[activeRef.current])
    save()
    run()
  }

  return (
    <div className="playground">
      <header className="playground__head">
        <div>
          <h1 className="playground__title">{title}</h1>
          <p className="playground__lede">{lede}</p>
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
              const ex = examples.find((x) => x.name === e.target.value)
              if (ex) loadFiles(ex.files)
            }}
          >
            <option value="" disabled>
              Load an example…
            </option>
            {examples.map((ex) => (
              <option key={ex.name} value={ex.name}>
                {ex.name}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn--ghost" onClick={() => loadFiles(emptyFiles)}>
          New
        </button>
      </div>

      <div className="rplay">
        <div className="rplay__code">
          <div className="rplay__tabs" role="tablist" aria-label="Files">
            {specs.map((f) => (
              <button
                key={f.name}
                role="tab"
                aria-selected={active === f.name}
                className={`rplay__tab ${active === f.name ? 'rplay__tab--active' : ''}`}
                onClick={() => switchTab(f.name)}
              >
                {f.name}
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
            {buildError && (
              <pre className="rplay__compile" role="alert">
                {buildError}
              </pre>
            )}
            <iframe
              ref={frame}
              title={`Preview of your ${title.replace(/ Editor$/, '')} code`}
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
