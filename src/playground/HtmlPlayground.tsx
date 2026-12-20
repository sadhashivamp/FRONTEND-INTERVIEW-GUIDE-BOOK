import { html } from '@codemirror/lang-html'
import { css } from '@codemirror/lang-css'
import { javascript } from '@codemirror/lang-javascript'
import LivePlayground, { type BuildResult, type FileSpec, type Files } from './LivePlayground'
import { buildHtmlPreview } from './htmlPreview'
import { HTML_EXAMPLES, HTML_STARTER } from './htmlExamples'

export const HTML_HANDOFF_KEY = 'fig-html-handoff'

const FILES: FileSpec[] = [
  { name: 'index.html', language: () => html() },
  { name: 'styles.css', language: () => css() },
  { name: 'script.js', language: () => javascript() },
]

const EMPTY: Files = { 'index.html': '<h1>Hello</h1>\n', 'styles.css': '', 'script.js': '' }

const build = (files: Files): BuildResult => ({
  ok: true,
  doc: buildHtmlPreview(files['index.html'], files['styles.css'], files['script.js']),
})

const fromHandoff = (code: string): Files => ({
  'index.html': code,
  'styles.css': 'body {\n  font-family: system-ui, sans-serif;\n  padding: 16px;\n}\n',
  'script.js': '',
})

export default function HtmlPlayground() {
  return (
    <LivePlayground
      title="HTML Editor"
      lede="Write HTML, CSS and JavaScript and see the page live, like CodePen. Your code is saved in this browser."
      files={FILES}
      storageKey="fig-html-playground"
      handoffKey={HTML_HANDOFF_KEY}
      examples={[HTML_STARTER, ...HTML_EXAMPLES.slice(1)]}
      emptyFiles={EMPTY}
      build={build}
      fromHandoff={fromHandoff}
    />
  )
}
