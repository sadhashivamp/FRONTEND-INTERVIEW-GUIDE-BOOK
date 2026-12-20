import { transform } from 'sucrase'
import reactUmd from '../../node_modules/react/umd/react.development.js?raw'
import reactDomUmd from '../../node_modules/react-dom/umd/react-dom.development.js?raw'
import { addLoopGuards, bridgeScript, inline, ERROR_BOX_CSS } from './previewBridge'

export type CompileResult = { ok: true; code: string } | { ok: false; error: string }

export function compile(source: string): CompileResult {
  try {
    const { code } = transform(source, {
      transforms: ['typescript', 'jsx', 'imports'],
      production: true,
      filePath: 'App.tsx',
    })
    let guarded = code
    try {
      guarded = addLoopGuards(code)
    } catch {
      /* keep unguarded code if the guard pass fails */
    }
    return { ok: true, code: guarded }
  } catch (e) {
    const err = e as Error & { loc?: { line: number; column: number } }
    const where = err.loc ? ` (line ${err.loc.line}, column ${err.loc.column + 1})` : ''
    const msg = err.message.replace(/^Error transforming [^:]+:\s*/, '').replace(/\s*\(\d+:\d+\)$/, '')
    return { ok: false, error: `SyntaxError: ${msg}${where}` }
  }
}

const RUNTIME = String.raw`
const modules = { react: React, 'react-dom': ReactDOM, 'react-dom/client': ReactDOM };
function require(name) {
  if (name in modules) return modules[name];
  if (/\.css$/.test(name)) return {};
  throw new Error('Cannot import "' + name + '": only react and react-dom are available in this editor.');
}
const module = { exports: {} };
const exports = module.exports;
try {
  (function (require, module, exports, React) {
    __USER_CODE__
  })(require, module, exports, React);
  const App = module.exports.default || (typeof window.App === 'function' ? window.App : null);
  if (App) {
    class Boundary extends React.Component {
      constructor(p) { super(p); this.state = { error: null }; }
      static getDerivedStateFromError(error) { return { error }; }
      componentDidCatch(error) { window.__figShowError(error.name + ': ' + error.message); }
      render() { return this.state.error ? null : this.props.children; }
    }
    ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Boundary, null, React.createElement(App)));
  } else if (!document.getElementById('root').hasChildNodes()) {
    document.getElementById('root').innerHTML = '<p style="font-family:system-ui;color:#555">Add <code>export default function App() { ... }</code> to see a preview.</p>';
  }
} catch (e) {
  window.__figShowError(e.name + ': ' + e.message);
}
`

export function buildPreview(compiled: string, css: string): string {
  const user = RUNTIME.replace('__USER_CODE__', () => compiled)
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin: 0; padding: 16px; font-family: system-ui, -apple-system, Segoe UI, sans-serif; color: #1d2939; background: #fff; }
  ${ERROR_BOX_CSS}
</style>
<style>${css.replace(/<\/style/gi, '<\\/style')}</style>
</head><body>
<pre id="__fig_error"></pre>
<div id="root"></div>
<script>${inline(bridgeScript())}</script>
<script>${inline(reactUmd)}</script>
<script>${inline(reactDomUmd)}</script>
<script>${inline(user)}</script>
</body></html>`
}
