import { useState } from 'react'
import { highlightCode } from '../highlight'
import type { Block } from '../content'
import { canRunInReactEditor, htmlShowsSomething } from '../playground/reactCheck'

export function CodeBlock({ code, lang, noRun = false }: { code: string; lang: string; noRun?: boolean }) {
  const [copied, setCopied] = useState(false)
  const isText = lang === 'text'
  const runnable = !noRun && (lang === 'js' || lang === 'javascript')
  const reactRunnable = !noRun && (lang === 'jsx' || lang === 'tsx') && canRunInReactEditor(code)
  const htmlRunnable = !noRun && lang === 'html' && htmlShowsSomething(code)
  const target = reactRunnable
    ? { key: 'fig-react-handoff', hash: '#/react-editor', label: '▶ Try it in the React editor' }
    : htmlRunnable
      ? { key: 'fig-html-handoff', hash: '#/html-editor', label: '▶ Try it in the HTML editor' }
      : { key: 'fig-playground-handoff', hash: '#/playground', label: '▶ Try it in the editor' }
  const openInEditor = () => {
    try {
      localStorage.setItem(target.key, code)
    } catch {
      /* storage blocked */
    }
    location.hash = target.hash
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard blocked */
    }
  }
  return (
    <div className={`code ${isText ? 'code--diagram' : ''}`}>
      {!isText && (
        <button className="code__copy" onClick={copy} aria-label="Copy code">
          {copied ? 'Copied' : 'Copy'}
        </button>
      )}
      <pre>
        {isText ? <code>{code}</code> : <code dangerouslySetInnerHTML={{ __html: highlightCode(code, lang) }} />}
      </pre>
      {(runnable || reactRunnable || htmlRunnable) && (
        <div className="code__foot">
          <button className="code__try" onClick={openInEditor}>
            {target.label}
          </button>
        </div>
      )}
    </div>
  )
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'definition':
      return (
        <p className="definition">
          <mark>{block.text}</mark>
        </p>
      )
    case 'paragraph':
      return <p className="para">{block.text}</p>
    case 'code':
      return <CodeBlock code={block.code} lang={block.lang} />
    case 'list':
      return block.ordered ? (
        <ol className="list list--ordered">
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ol>
      ) : (
        <ul className="list">
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )
    case 'table':
      return (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (j === 0 && block.head.length > 2 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}
