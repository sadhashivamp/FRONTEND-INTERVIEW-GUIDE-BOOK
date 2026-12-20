// Runs user JavaScript inside a Web Worker so a frozen loop can be stopped
// without freezing the page. console.* calls are formatted and sent back.

export type LogLevel = 'log' | 'info' | 'warn' | 'error' | 'result' | 'system'
export type LogLine = { level: LogLevel; text: string }

// format() and tableText() are shared by the JS worker and the React preview
export const FORMAT_SOURCE = String.raw`
const MAX_ITEMS = 100;

function format(value, depth, seen, top) {
  const t = typeof value;
  if (value === null) return 'null';
  if (t === 'undefined') return 'undefined';
  if (t === 'string') return top ? value : JSON.stringify(value);
  if (t === 'number' || t === 'boolean') return Object.is(value, -0) ? '-0' : String(value);
  if (t === 'bigint') return value + 'n';
  if (t === 'symbol') return value.toString();
  if (t === 'function') {
    const src = Function.prototype.toString.call(value);
    if (/^class\b/.test(src)) return '[class ' + (value.name || 'anonymous') + ']';
    return 'ƒ ' + (value.name || 'anonymous') + '()';
  }
  if (seen.has(value)) return '[Circular]';
  if (value instanceof Error) return value.name + ': ' + value.message;
  if (value instanceof Date) return isNaN(value) ? 'Invalid Date' : value.toISOString();
  if (value instanceof RegExp) return String(value);
  if (value instanceof Promise) return 'Promise {<pending or settled>}';
  if (value instanceof WeakMap) return 'WeakMap { <items unknown> }';
  if (value instanceof WeakSet) return 'WeakSet { <items unknown> }';
  if (depth > 3) return Array.isArray(value) ? '[Array]' : '[Object]';
  seen.add(value);
  let out;
  if (Array.isArray(value)) {
    const items = value.slice(0, MAX_ITEMS).map((v) => format(v, depth + 1, seen, false));
    if (value.length > MAX_ITEMS) items.push('... ' + (value.length - MAX_ITEMS) + ' more');
    out = '[' + items.join(', ') + ']';
  } else if (value instanceof Map) {
    const items = [...value].slice(0, MAX_ITEMS).map(([k, v]) => format(k, depth + 1, seen, false) + ' => ' + format(v, depth + 1, seen, false));
    out = 'Map(' + value.size + ') {' + (items.length ? ' ' + items.join(', ') + ' ' : '') + '}';
  } else if (value instanceof Set) {
    const items = [...value].slice(0, MAX_ITEMS).map((v) => format(v, depth + 1, seen, false));
    out = 'Set(' + value.size + ') {' + (items.length ? ' ' + items.join(', ') + ' ' : '') + '}';
  } else if (ArrayBuffer.isView(value)) {
    out = value.constructor.name + '(' + value.length + ') [' + Array.from(value).slice(0, MAX_ITEMS).join(', ') + ']';
  } else {
    const keys = Object.keys(value);
    const proto = Object.getPrototypeOf(value);
    const name = proto && proto !== Object.prototype && proto.constructor ? proto.constructor.name + ' ' : '';
    const items = keys.slice(0, MAX_ITEMS).map((k) => {
      const key = /^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k);
      return key + ': ' + format(value[k], depth + 1, seen, false);
    });
    out = name + (items.length ? '{ ' + items.join(', ') + ' }' : '{}');
  }
  seen.delete(value);
  return out;
}

function tableText(data) {
  if (data === null || typeof data !== 'object') return format(data, 0, new Set(), true);
  const rows = Object.keys(data);
  const cols = [];
  rows.forEach((r) => {
    const v = data[r];
    if (v && typeof v === 'object') Object.keys(v).forEach((c) => { if (!cols.includes(c)) cols.push(c); });
  });
  const head = ['(index)'].concat(cols.length ? cols : ['Values']);
  const body = rows.map((r) => {
    const v = data[r];
    return [r].concat(cols.length ? cols.map((c) => (v && c in v ? format(v[c], 1, new Set(), false) : '')) : [format(v, 1, new Set(), false)]);
  });
  const widths = head.map((h, i) => Math.max(h.length, ...body.map((b) => b[i].length)));
  const line = (cells) => cells.map((c, i) => c.padEnd(widths[i])).join(' | ');
  return [line(head), widths.map((w) => '-'.repeat(w)).join('-+-')].concat(body.map(line)).join('\n');
}

`

const WORKER_SOURCE = FORMAT_SOURCE + String.raw`
function send(level, args) {
  const text = args.map((a) => format(a, 0, new Set(), true)).join(' ');
  postMessage({ type: 'log', level, text });
}

const counts = {};
const timers = {};
console.log = (...a) => send('log', a);
console.info = (...a) => send('info', a);
console.debug = (...a) => send('log', a);
console.warn = (...a) => send('warn', a);
console.error = (...a) => send('error', a);
console.table = (d) => postMessage({ type: 'log', level: 'log', text: tableText(d) });
console.count = (label = 'default') => { counts[label] = (counts[label] || 0) + 1; send('log', [label + ': ' + counts[label]]); };
console.time = (label = 'default') => { timers[label] = performance.now(); };
console.timeEnd = (label = 'default') => {
  if (label in timers) send('log', [label + ': ' + (performance.now() - timers[label]).toFixed(2) + ' ms']);
  delete timers[label];
};
console.assert = (cond, ...a) => { if (!cond) send('error', ['Assertion failed:'].concat(a)); };
console.clear = () => postMessage({ type: 'clear' });

// Track open timers so we know when the program has finished.
let pending = 0;
const realSetTimeout = setTimeout, realClearTimeout = clearTimeout;
const realSetInterval = setInterval, realClearInterval = clearInterval;
const live = new Set();
self.setTimeout = (fn, ms, ...args) => {
  pending++;
  const id = realSetTimeout(() => {
    live.delete(id); pending--;
    try { typeof fn === 'function' ? fn(...args) : null; } catch (e) { reportError(e); }
    checkDone();
  }, ms);
  live.add(id);
  return id;
};
self.clearTimeout = (id) => { if (live.delete(id)) { pending--; realClearTimeout(id); checkDone(); } };
const intervals = new Set();
self.setInterval = (fn, ms, ...args) => {
  pending++;
  const id = realSetInterval(() => { try { fn(...args); } catch (e) { reportError(e); } }, ms);
  intervals.add(id);
  return id;
};
self.clearInterval = (id) => { if (intervals.delete(id)) { pending--; realClearInterval(id); checkDone(); } };

function reportError(e) {
  const msg = e && e.stack ? String(e.name || 'Error') + ': ' + e.message : String(e);
  postMessage({ type: 'log', level: 'error', text: 'Uncaught ' + msg });
}
self.addEventListener('unhandledrejection', (e) => {
  e.preventDefault();
  reportError(e.reason instanceof Error ? e.reason : { name: 'Error', message: format(e.reason, 0, new Set(), true), stack: 1 });
  checkDone();
});

let mainDone = false;
function checkDone() {
  if (!mainDone) return;
  // let queued microtasks run first, then confirm nothing is pending
  // a short wait lets queued microtasks and unhandled-rejection reports arrive first
  realSetTimeout(() => { if (pending === 0) postMessage({ type: 'done' }); }, 30);
}

self.onmessage = async (event) => {
  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const fn = new AsyncFunction('"use strict";\n' + event.data);
    await fn();
  } catch (e) {
    reportError(e);
  }
  mainDone = true;
  checkDone();
};
`

let workerUrl: string | null = null

export type RunHandle = { stop: () => void }

export function runCode(
  code: string,
  onLog: (line: LogLine) => void,
  onClear: () => void,
  onFinish: (reason: 'done' | 'timeout' | 'stopped') => void,
  timeoutMs = 6000,
): RunHandle {
  if (!workerUrl) workerUrl = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: 'text/javascript' }))
  const worker = new Worker(workerUrl)
  let finished = false
  const finish = (reason: 'done' | 'timeout' | 'stopped') => {
    if (finished) return
    finished = true
    clearTimeout(timer)
    worker.terminate()
    onFinish(reason)
  }
  const timer = setTimeout(() => finish('timeout'), timeoutMs)
  worker.onmessage = (e: MessageEvent) => {
    const msg = e.data
    if (msg.type === 'log') onLog({ level: msg.level, text: msg.text })
    else if (msg.type === 'clear') onClear()
    else if (msg.type === 'done') finish('done')
  }
  worker.onerror = (e) => {
    e.preventDefault()
    onLog({ level: 'error', text: e.message || 'Error' })
    finish('done')
  }
  worker.postMessage(code)
  return { stop: () => finish('stopped') }
}
