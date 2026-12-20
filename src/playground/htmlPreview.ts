import { addLoopGuards, bridgeScript, inline } from './previewBridge'

// Builds the preview page from index.html, styles.css and script.js.
// index.html can be a full page or just the part that goes inside <body>.
export function buildHtmlPreview(html: string, css: string, js: string): string {
  let guarded = js
  try {
    guarded = addLoopGuards(js)
  } catch {
    /* keep the script as written */
  }
  const head = `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>${inline(bridgeScript())}</script>`
  const style = `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`
  // the script runs after the page's HTML, like a <script> placed at the end of <body>
  const script = guarded.trim() ? `<script>${inline(guarded)}\n</script>` : ''

  if (/<html[\s>]|<body[\s>]|<head[\s>]/i.test(html)) {
    let doc = html
    if (/<head[^>]*>/i.test(doc)) doc = doc.replace(/<head[^>]*>/i, (m) => `${m}\n${head}`)
    else if (/<html[^>]*>/i.test(doc)) doc = doc.replace(/<html[^>]*>/i, (m) => `${m}<head>${head}</head>`)
    else doc = head + doc
    doc = /<\/head>/i.test(doc) ? doc.replace(/<\/head>/i, `${style}</head>`) : doc.replace(/<body/i, `${style}<body`)
    doc = /<\/body>/i.test(doc) ? doc.replace(/<\/body>(?![\s\S]*<\/body>)/i, `${script}</body>`) : doc + script
    return doc
  }

  return `<!doctype html>
<html><head>${head}
<style>body { font-family: system-ui, -apple-system, Segoe UI, sans-serif; color: #1d2939; }</style>
${style}
</head><body>
${html}
${script}
</body></html>`
}
