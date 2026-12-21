import { FORMAT_SOURCE } from '../playground/runner'
import { HELPERS } from './harness'

export type TestResult = { pass: boolean; got?: string; error?: string; threw?: string | null; ms: number; timedOut?: boolean }
export type RunMessage =
  | { type: 'result'; index: number; result: TestResult }
  | { type: 'log'; level: 'log' | 'info' | 'warn' | 'error'; text: string }
  | { type: 'done' }
  | { type: 'fatal'; error: string }

const WORKER = String.raw`
${FORMAT_SOURCE}
${HELPERS}
const send = (level, args) => postMessage({ type: 'log', level, text: args.map((a) => format(a, 0, new Set(), true)).join(' ') });
let logCount = 0;
const limited = (level) => (...a) => { if (++logCount <= 200) send(level, a); else if (logCount === 201) send('warn', ['…more console output hidden']); };
console.log = limited('log'); console.info = limited('info'); console.debug = limited('log');
console.warn = limited('warn'); console.error = limited('error');
console.table = (d) => postMessage({ type: 'log', level: 'log', text: tableText(d) });
self.addEventListener('unhandledrejection', (e) => e.preventDefault());
globalThis.__report = (index, r) => {
  const out = { pass: r.pass, ms: r.ms };
  if ('got' in r) out.got = format(r.got, 0, new Set(), true);
  if (r.error) out.error = r.error;
  if ('threw' in r) out.threw = r.threw;
  postMessage({ type: 'result', index, result: out });
};
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
self.onmessage = async (e) => {
  let fn;
  try {
    fn = new AsyncFunction('"use strict";\n' + e.data);
  } catch (err) {
    postMessage({ type: 'fatal', error: (err && err.name ? err.name + ': ' : '') + (err && err.message) });
    return;
  }
  try {
    await fn();
    postMessage({ type: 'done' });
  } catch (err) {
    postMessage({ type: 'fatal', error: (err && err.name ? err.name + ': ' : '') + (err && err.message) });
  }
};
`

let url: string | null = null

export function runTests(program: string, onMessage: (m: RunMessage) => void, timeoutMs = 8000): { stop: () => void } {
  url ??= URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }))
  const worker = new Worker(url)
  let finished = false
  const end = () => {
    if (finished) return
    finished = true
    clearTimeout(timer)
    worker.terminate()
  }
  const timer = setTimeout(() => {
    if (finished) return
    end()
    onMessage({ type: 'fatal', error: `Stopped after ${timeoutMs / 1000} seconds: your code may have an endless loop, or a promise that never settles.` })
  }, timeoutMs)
  worker.onmessage = (e: MessageEvent<RunMessage>) => {
    if (finished) return
    onMessage(e.data)
    if (e.data.type === 'done' || e.data.type === 'fatal') end()
  }
  worker.onerror = (e) => {
    e.preventDefault()
    if (finished) return
    onMessage({ type: 'fatal', error: e.message || 'The code crashed.' })
    end()
  }
  worker.postMessage(program)
  return { stop: () => end() }
}
