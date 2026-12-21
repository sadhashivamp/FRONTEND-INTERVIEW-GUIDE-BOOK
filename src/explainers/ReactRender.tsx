import { useStepper, StepControls } from './Stepper'

const CODE = [
  'function Counter() {',
  '  const [count, setCount] = useState(0);',
  '',
  '  useEffect(() => {',
  '    document.title = `Count: ${count}`;',
  '  }, [count]);',
  '',
  '  return (',
  '    <button onClick={() => setCount(count + 1)}>',
  '      Clicked {count} times',
  '    </button>',
  '  );',
  '}',
]

const STAGES = ['Trigger', 'Render', 'Reconcile', 'Commit', 'Paint', 'Effects']

type Step = {
  stage: number // index in STAGES, -1 = idle
  lines: number[]
  count: number // value React uses in this render
  oldTree: string
  newTree: string | null
  diff: boolean
  dom: number // what the real DOM shows
  title: string
  note: string
}

const STEPS: Step[] = [
  { stage: -1, lines: [], count: 0, oldTree: 'Clicked 0 times', newTree: null, diff: false, dom: 0, title: 'Count: 0', note: 'The page shows "Clicked 0 times". React keeps a virtual DOM tree of what is on screen.' },
  { stage: 0, lines: [8], count: 0, oldTree: 'Clicked 0 times', newTree: null, diff: false, dom: 0, title: 'Count: 0', note: 'Trigger: you click. setCount(1) does NOT change the screen right away. It asks React to schedule a re-render.' },
  { stage: 1, lines: [0, 1], count: 1, oldTree: 'Clicked 0 times', newTree: null, diff: false, dom: 0, title: 'Count: 0', note: 'Render phase: React calls Counter() again. This time useState returns 1. Rendering is just calling your function, nothing is on screen yet.' },
  { stage: 1, lines: [7, 8, 9, 10, 11], count: 1, oldTree: 'Clicked 0 times', newTree: 'Clicked 1 times', diff: false, dom: 0, title: 'Count: 0', note: 'The component returns new JSX, a new virtual DOM tree: <button>Clicked 1 times</button>.' },
  { stage: 2, lines: [], count: 1, oldTree: 'Clicked 0 times', newTree: 'Clicked 1 times', diff: true, dom: 0, title: 'Count: 0', note: 'Reconciliation: React compares (diffs) the new tree with the old one. Same <button> type, so it keeps the element and only the text changed.' },
  { stage: 3, lines: [], count: 1, oldTree: 'Clicked 1 times', newTree: null, diff: false, dom: 1, title: 'Count: 0', note: 'Commit phase: React applies only the difference to the real DOM: it updates one text node. The button element is reused, not recreated.' },
  { stage: 4, lines: [], count: 1, oldTree: 'Clicked 1 times', newTree: null, diff: false, dom: 1, title: 'Count: 0', note: 'Paint: the browser draws the change on screen. You now see "Clicked 1 times".' },
  { stage: 5, lines: [3, 4, 5], count: 1, oldTree: 'Clicked 1 times', newTree: null, diff: false, dom: 1, title: 'Count: 1', note: 'Effects: after paint, React runs useEffect because count changed (0 → 1). The tab title updates. Effects never block what you see.' },
  { stage: -1, lines: [], count: 1, oldTree: 'Clicked 1 times', newTree: null, diff: false, dom: 1, title: 'Count: 1', note: 'Done. Remember: Trigger → Render (call components) → Reconcile (diff) → Commit (DOM) → Paint → Effects.' },
]

export default function ReactRender() {
  const stepper = useStepper(STEPS.length, 2200)
  const s = STEPS[stepper.step]
  return (
    <div className="ex">
      <ol className="ex-stages" aria-label="React update stages">
        {STAGES.map((name, i) => (
          <li key={name} className={i === s.stage ? 'on' : i < s.stage || (s.stage === -1 && stepper.step > 0) ? 'done' : ''}>
            {name}
          </li>
        ))}
      </ol>
      <div className="ex-grid ex-grid--react">
        <pre className="ex-code" aria-label="Component code">
          {CODE.map((l, i) => (
            <span key={i} className={`ex-code__line ${s.lines.includes(i) ? 'ex-code__line--on' : ''}`}>
              <span className="ex-code__n">{i + 1}</span>
              {l || ' '}
            </span>
          ))}
        </pre>
        <div className="ex-col">
          <div className="ex-box">
            <div className="ex-box__title">State</div>
            <div className="ex-state">count = {s.count}</div>
          </div>
          <div className={`ex-box ${s.diff ? 'ex-box--diff' : ''}`}>
            <div className="ex-box__title">Virtual DOM</div>
            <div className="ex-tree">
              <span className="ex-item">{'<button>'}{s.diff ? <del>{s.oldTree}</del> : s.oldTree}</span>
              {s.newTree && (
                <span className="ex-item ex-item--new">
                  {'<button>'}
                  {s.diff ? <ins>{s.newTree}</ins> : s.newTree}
                  <small> (new)</small>
                </span>
              )}
            </div>
          </div>
          <div className="ex-box">
            <div className="ex-box__title">Screen (real DOM)</div>
            <div className="ex-screen">
              <span className="ex-tab">{s.title}</span>
              <button className={`ex-fakebtn ${s.stage === 0 ? 'ex-fakebtn--press' : ''}`} tabIndex={-1}>
                Clicked {s.dom} times
              </button>
            </div>
          </div>
        </div>
      </div>
      <p className="ex-note" aria-live="polite">
        <strong>
          Step {stepper.step + 1} of {STEPS.length}.
        </strong>{' '}
        {s.note}
      </p>
      <StepControls {...stepper} />
    </div>
  )
}
