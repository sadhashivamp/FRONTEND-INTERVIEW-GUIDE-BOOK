import { javascript } from '@codemirror/lang-javascript'
import { css } from '@codemirror/lang-css'
import LivePlayground, { type BuildResult, type Example, type FileSpec, type Files } from './LivePlayground'
import { buildPreview, compile } from './reactPreview'
import { prepareSnippet } from './reactCheck'
import { REACT_EXAMPLES, REACT_STARTER } from './reactExamples'

export const REACT_HANDOFF_KEY = 'fig-react-handoff'

const FILES: FileSpec[] = [
  { name: 'App.jsx', language: () => javascript({ jsx: true, typescript: true }) },
  { name: 'styles.css', language: () => css() },
]

const EXAMPLES: Example[] = REACT_EXAMPLES.map((ex) => ({
  name: ex.name,
  files: { 'App.jsx': ex.app, 'styles.css': ex.css },
}))

const EMPTY: Files = {
  'App.jsx': 'export default function App() {\n  return <h1>Hello React</h1>;\n}\n',
  'styles.css': '',
}

function build(files: Files): BuildResult {
  const result = compile(files['App.jsx'])
  if (!result.ok) return result
  return { ok: true, doc: buildPreview(result.code, files['styles.css']) }
}

const fromHandoff = (code: string): Files => ({ 'App.jsx': prepareSnippet(code), 'styles.css': REACT_STARTER.css })

export default function ReactPlayground() {
  return (
    <LivePlayground
      title="React Editor"
      lede="Write a React component and see it live. You can import React hooks; other npm packages aren't available. Your code is saved in this browser."
      files={FILES}
      storageKey="fig-react-playground"
      handoffKey={REACT_HANDOFF_KEY}
      examples={EXAMPLES}
      emptyFiles={EMPTY}
      build={build}
      fromHandoff={fromHandoff}
    />
  )
}
