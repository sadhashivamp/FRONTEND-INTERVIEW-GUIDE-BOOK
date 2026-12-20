import { parser } from '@lezer/javascript'
import { FORMAT_SOURCE } from './runner'

const LOOP_LIMIT_MS = 2000

// Insert a time check into every loop so an endless loop throws instead of freezing the page.
export function addLoopGuards(code: string): string {
  const tree = parser.parse(code)
  const edits: { at: number; text: string }[] = []
  let id = 0
  tree.iterate({
    enter(node) {
      if (node.name !== 'ForStatement' && node.name !== 'WhileStatement' && node.name !== 'DoStatement') return
      const n = node.node
      // the loop body is the last statement child (or the first one for do-while)
      let body = node.name === 'DoStatement' ? n.firstChild?.nextSibling : n.lastChild
      if (!body) return
      const guardVar = `__loop${id++}`
      const check = `if (Date.now() - ${guardVar} > ${LOOP_LIMIT_MS}) throw new RangeError("A loop ran for more than ${LOOP_LIMIT_MS / 1000} seconds and was stopped (endless loop?)");`
      edits.push({ at: n.from, text: `{let ${guardVar} = Date.now(); ` })
      edits.push({ at: n.to, text: '}' })
      if (body.name === 'Block') {
        edits.push({ at: body.from + 1, text: check })
      } else {
        edits.push({ at: body.from, text: `{${check}` })
        edits.push({ at: body.to, text: '}' })
      }
    },
  })
  edits.sort((a, b) => b.at - a.at)
  let out = code
  for (const e of edits) out = out.slice(0, e.at) + e.text + out.slice(e.at)
  return out
}

// Escape "</script" inside inline scripts.
export const inline = (js: string) => js.replace(/<\/script/gi, '<\\/script')

const BRIDGE = String.raw`
const post = (msg) => parent.postMessage(Object.assign({ __fig: true }, msg), '*');
// supports console.log("%s items", n) style messages (React's warnings use them)
function applyFormat(args) {
  if (typeof args[0] !== 'string' || !/%[sdifoOc]/.test(args[0])) return args;
  const rest = args.slice(1);
  const first = args[0].replace(/%([sdifoOc])/g, (m, t) => {
    if (!rest.length) return m;
    const v = rest.shift();
    if (t === 'c') return '';
    if (t === 'd' || t === 'i') return String(parseInt(v));
    if (t === 'f') return String(parseFloat(v));
    return typeof v === 'string' ? v : format(v, 0, new Set(), true);
  });
  return [first, ...rest];
}
const send = (level, args) => {
  args = applyFormat(args);
  if (typeof args[0] === 'string' && args[0].indexOf('Download the React DevTools') !== -1) return;
  // React adds a long component stack to warnings; keep the first lines
  let text = args.map((a) => format(a, 0, new Set(), true)).join(' ');
  if (text.indexOf('The above error occurred in') === 0) return; // the error itself is already shown
  text = text.split('\n').filter((l) => !/at Boundary\b/.test(l)).join('\n').replace(/ \(about:srcdoc:\d+:\d+\)/g, '');
  if (level === 'error' && text.indexOf('Warning: ') === 0) level = 'warn';
  post({ type: 'log', level, text: text.length > 1200 ? text.slice(0, 1200) + '…' : text });
};
const counts = {}, timers = {};
console.log = (...a) => send('log', a);
console.info = (...a) => send('info', a);
console.debug = (...a) => send('log', a);
console.warn = (...a) => send('warn', a);
let lastError = '';
console.error = (...a) => {
  // React also logs render errors; show each error once
  if (a.length === 1 && a[0] instanceof Error) {
    const m = a[0].name + ': ' + a[0].message;
    if (m === lastError) return;
    lastError = m;
  }
  send('error', a);
};
console.table = (d) => post({ type: 'log', level: 'log', text: tableText(d) });
console.count = (l = 'default') => { counts[l] = (counts[l] || 0) + 1; send('log', [l + ': ' + counts[l]]); };
console.time = (l = 'default') => { timers[l] = performance.now(); };
console.timeEnd = (l = 'default') => { if (l in timers) send('log', [l + ': ' + (performance.now() - timers[l]).toFixed(2) + ' ms']); delete timers[l]; };
console.clear = () => post({ type: 'clear' });
function showError(msg) {
  if (msg !== lastError) post({ type: 'log', level: 'error', text: msg });
  lastError = msg;
  const box = document.getElementById('__fig_error');
  if (!box) return;
  box.textContent = msg;
  box.style.display = 'block';
}
window.addEventListener('error', (e) => { showError((e.error && e.error.name ? e.error.name + ': ' : '') + (e.error ? e.error.message : e.message)); });
window.addEventListener('unhandledrejection', (e) => { const r = e.reason; showError('Uncaught (in promise) ' + (r && r.message ? r.name + ': ' + r.message : String(r))); });
window.alert = (m) => send('info', ['alert: ' + m]);
`


// Runs before the user's code: sends console output and errors to the editor.
// Wrapped in a function so names like "post" or "send" stay free for the user's own scripts.
export function bridgeScript(): string {
  return `(function () {\n${FORMAT_SOURCE}\n${BRIDGE}\nwindow.__figShowError = showError;\n})();`
}

export const ERROR_BOX_CSS = `#__fig_error { display: none; margin: 0 0 12px; padding: 12px 14px; border-radius: 8px; background: #fef3f2; color: #b42318;
    border: 1px solid #fecdca; font: 13px/1.5 ui-monospace, monospace; white-space: pre-wrap; }`
