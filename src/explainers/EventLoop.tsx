import { useStepper, StepControls } from './Stepper'

const CODE = [
  "console.log('1: start');",
  'setTimeout(() => {',
  "  console.log('4: timeout');",
  '}, 0);',
  'Promise.resolve().then(() => {',
  "  console.log('3: promise');",
  '});',
  "console.log('2: end');",
]

type Step = {
  line: number | null // highlighted line (0-based)
  stack: string[]
  webApis: string[]
  micro: string[]
  macro: string[]
  output: string[]
  note: string
}

const STEPS: Step[] = [
  { line: null, stack: [], webApis: [], micro: [], macro: [], output: [], note: 'The script starts. JavaScript has one call stack, so it runs one thing at a time.' },
  { line: null, stack: ['main()'], webApis: [], micro: [], macro: [], output: [], note: 'The whole script is pushed onto the call stack as the "main" task.' },
  { line: 0, stack: ['main()', "console.log('1')"], webApis: [], micro: [], macro: [], output: [], note: 'console.log is called: it goes on top of the stack.' },
  { line: 0, stack: ['main()'], webApis: [], micro: [], macro: [], output: ['1: start'], note: 'It prints "1: start" and is popped off the stack.' },
  { line: 1, stack: ['main()', 'setTimeout()'], webApis: [], micro: [], macro: [], output: ['1: start'], note: 'setTimeout is called. It belongs to the browser (a Web API), not to JavaScript itself.' },
  { line: 1, stack: ['main()'], webApis: ['timer 0ms → cb'], micro: [], macro: [], output: ['1: start'], note: 'The browser starts a 0 ms timer and JavaScript moves on immediately. It does not wait.' },
  { line: 1, stack: ['main()'], webApis: [], micro: [], macro: ['timeout cb'], output: ['1: start'], note: 'The timer finishes, so its callback goes to the task queue (macrotask queue). It must wait until the stack is empty.' },
  { line: 4, stack: ['main()', 'Promise.then()'], webApis: [], micro: [], macro: ['timeout cb'], output: ['1: start'], note: 'Promise.resolve().then(...) runs. The promise is already resolved…' },
  { line: 4, stack: ['main()'], webApis: [], micro: ['promise cb'], macro: ['timeout cb'], output: ['1: start'], note: '…so its callback goes to the microtask queue. Microtasks have higher priority than tasks.' },
  { line: 7, stack: ['main()', "console.log('2')"], webApis: [], micro: ['promise cb'], macro: ['timeout cb'], output: ['1: start'], note: 'The last line runs: console.log goes on the stack.' },
  { line: 7, stack: ['main()'], webApis: [], micro: ['promise cb'], macro: ['timeout cb'], output: ['1: start', '2: end'], note: 'It prints "2: end". All synchronous code is done.' },
  { line: null, stack: [], webApis: [], micro: ['promise cb'], macro: ['timeout cb'], output: ['1: start', '2: end'], note: 'main() finishes and the stack is empty. Now the event loop checks the queues: microtasks first, all of them.' },
  { line: 5, stack: ['promise cb'], webApis: [], micro: [], macro: ['timeout cb'], output: ['1: start', '2: end'], note: 'The promise callback moves from the microtask queue to the stack and runs.' },
  { line: 5, stack: [], webApis: [], micro: [], macro: ['timeout cb'], output: ['1: start', '2: end', '3: promise'], note: 'It prints "3: promise". The microtask queue is now empty.' },
  { line: 2, stack: ['timeout cb'], webApis: [], micro: [], macro: [], output: ['1: start', '2: end', '3: promise'], note: 'Only now does the event loop take ONE task from the task queue: the setTimeout callback.' },
  { line: 2, stack: [], webApis: [], micro: [], macro: [], output: ['1: start', '2: end', '3: promise', '4: timeout'], note: 'It prints "4: timeout". Final order: 1, 2, 3, 4. A 0 ms timeout still runs after promises.' },
]

function Box({ title, items, kind }: { title: string; items: string[]; kind: string }) {
  return (
    <div className={`ex-box ex-box--${kind}`}>
      <div className="ex-box__title">{title}</div>
      <div className={`ex-box__items ${kind === 'stack' ? 'ex-box__items--stack' : ''}`}>
        {items.length === 0 && <span className="ex-empty">empty</span>}
        {items.map((it, i) => (
          <span key={it + i} className="ex-item">
            {it}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function EventLoop() {
  const stepper = useStepper(STEPS.length)
  const s = STEPS[stepper.step]
  return (
    <div className="ex">
      <div className="ex-grid ex-grid--loop">
        <pre className="ex-code" aria-label="Code">
          {CODE.map((l, i) => (
            <span key={i} className={`ex-code__line ${s.line === i ? 'ex-code__line--on' : ''}`}>
              <span className="ex-code__n">{i + 1}</span>
              {l}
            </span>
          ))}
        </pre>
        <Box title="Call stack" items={[...s.stack].reverse()} kind="stack" />
        <Box title="Web APIs (browser)" items={s.webApis} kind="web" />
        <Box title="Microtask queue (promises)" items={s.micro} kind="micro" />
        <Box title="Task queue (setTimeout, events)" items={s.macro} kind="macro" />
        <Box title="Console" items={s.output} kind="console" />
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
