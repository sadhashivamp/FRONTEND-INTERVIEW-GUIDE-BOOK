// Small, dependency-free checks so topic pages can decide whether a React snippet
// will run in the React editor (React 18 + React DOM only, no other packages).

const REACT_EXPORTS = [
  'useState', 'useEffect', 'useLayoutEffect', 'useInsertionEffect', 'useRef', 'useMemo', 'useCallback',
  'useReducer', 'useContext', 'useId', 'useTransition', 'useDeferredValue', 'useImperativeHandle',
  'useSyncExternalStore', 'useDebugValue', 'createContext', 'memo', 'forwardRef', 'lazy', 'Suspense',
  'Fragment', 'StrictMode', 'Profiler', 'startTransition', 'createElement', 'cloneElement', 'Children',
  'isValidElement', 'Component', 'PureComponent', 'createRef',
]
const DOM_EXPORTS = ['createPortal', 'flushSync']
const BUILTIN_TAGS = new Set(['Fragment', 'StrictMode', 'Suspense', 'Profiler'])

const COMPONENT_DEF =
  /(?:function\s+([A-Z]\w*)\s*\(|(?:const|let|var)\s+([A-Z]\w*)\s*=\s*(?:memo\(|forwardRef\(|React\.memo\(|React\.forwardRef\()?\s*(?:\([^)]*\)|\w+)\s*=>|class\s+([A-Z]\w*)\s+extends)/g

function definedNames(code: string): Set<string> {
  const names = new Set<string>()
  for (const m of code.matchAll(/(?:function|class)\s+([A-Za-z_$][\w$]*)/g)) names.add(m[1])
  for (const m of code.matchAll(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/g)) names.add(m[1])
  for (const m of code.matchAll(/(?:const|let|var)\s+\{([^}]*)\}\s*=/g))
    for (const part of m[1].split(',')) {
      const n = part.split(':').pop()?.split('=')[0].trim()
      if (n) names.add(n)
    }
  for (const m of code.matchAll(/import\s+([\s\S]*?)\s+from/g))
    for (const n of m[1].match(/[A-Za-z_$][\w$]*/g) ?? []) if (n !== 'as') names.add(n)
  return names
}

export function componentNames(code: string): string[] {
  return [...code.matchAll(COMPONENT_DEF)].map((m) => m[1] || m[2] || m[3])
}

// components that can render without props: function X() / const X = () =>
function propFreeComponents(code: string): string[] {
  return [
    ...code.matchAll(/(?:function\s+([A-Z]\w*)\s*\(\s*\)|(?:const|let|var)\s+([A-Z]\w*)\s*=\s*(?:memo\()?\s*\(\s*\)\s*=>)/g),
  ].map((m) => m[1] || m[2])
}

// Lines like "<Card>...</Card>" written at the top level show how a component is used.
function splitUsage(code: string): { body: string; usage: string } {
  const lines = code.split('\n')
  const body: string[] = []
  const usage: string[] = []
  let inUsage = false
  for (const line of lines) {
    if (/^<[A-Za-z]/.test(line)) inUsage = true
    else if (inUsage && (/^\S/.test(line) && !/^<\//.test(line))) inUsage = false
    else if (inUsage && line.trim() === '') inUsage = false
    ;(inUsage ? usage : body).push(line)
  }
  return { body: body.join('\n'), usage: usage.join('\n').trim() }
}

export function canRunInReactEditor(code: string): boolean {
  const components = componentNames(code)
  if (!components.length || !/<[A-Za-z>]/.test(code)) return false
  if (!propFreeComponents(code).length && !splitUsage(code).usage && !/export\s+default/.test(code)) return false
  // only react / react-dom imports
  for (const m of code.matchAll(/from\s+['"]([^'"]+)['"]/g))
    if (!/^(react|react-dom|react-dom\/client)$/.test(m[1]) && !/\.css$/.test(m[1])) return false
  if (/\brequire\(/.test(code)) return false
  // server components, tests and Next.js-only code
  if (/async\s+function\s+[A-Z]|['"]use (server|client)['"]|(?<![.\w$])(describe|test|it|expect)\(|\bprocess\.env\b/.test(code)) return false
  const defined = definedNames(code)
  const known = new Set([...defined, ...REACT_EXPORTS, ...DOM_EXPORTS, 'React', 'ReactDOM'])
  // every component used in JSX must exist (X.Provider needs X)
  for (const m of code.matchAll(/<([A-Z][\w$]*)/g)) if (!known.has(m[1]) && !BUILTIN_TAGS.has(m[1])) return false
  // every hook called must be a React hook or defined in the snippet
  for (const m of code.matchAll(/\b(use[A-Z]\w*)\s*\(/g)) if (!known.has(m[1])) return false
  return true
}

// Add missing React imports and a default export so a topic snippet can render.
export function prepareSnippet(code: string): string {
  const defined = definedNames(code)
  const used = (n: string) => new RegExp(`\\b${n}\\b`).test(code)
  const header: string[] = []
  const reactNames = REACT_EXPORTS.filter((n) => used(n) && !defined.has(n))
  const domNames = DOM_EXPORTS.filter((n) => used(n) && !defined.has(n))
  if (reactNames.length) header.push(`import { ${reactNames.join(', ')} } from "react";`)
  if (domNames.length) header.push(`import { ${domNames.join(', ')} } from "react-dom";`)
  const { body, usage } = splitUsage(code)
  let out = header.length ? `${header.join('\n')}\n\n${body}` : body
  if (usage && !/export\s+default/.test(code) && !componentNames(code).includes('App')) {
    const indented = usage.split('\n').map((l) => '      ' + l).join('\n')
    out += `\n\n// added by the editor: shows the usage example above\nexport default function App() {\n  return (\n    <>\n${indented}\n    </>\n  );\n}\n`
  } else if (!/export\s+default/.test(code)) {
    const comps = propFreeComponents(code).length ? propFreeComponents(code) : componentNames(code)
    const roots = comps.filter((n) => !new RegExp(`<${n}[\\s/>]`).test(code))
    const root = comps.includes('App') ? 'App' : roots[roots.length - 1] ?? comps[comps.length - 1]
    if (root) out += `\n\n// added by the editor so the preview can show it\nexport default ${root};\n`
  }
  return out
}

// Topic snippets: only offer "Try it" when the HTML shows something on the page.
export function htmlShowsSomething(code: string): boolean {
  const stripped = code
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<head[\s\S]*?<\/head>/gi, '')
    .replace(/<(script|style|title|noscript|template)[\s\S]*?<\/\1>/gi, '')
    .replace(/<(meta|link|base|!doctype|\/?html|\/?head|\/?body)[^>]*>/gi, '')
  return /<[a-z][\w-]*[\s>/]/i.test(stripped)
}
