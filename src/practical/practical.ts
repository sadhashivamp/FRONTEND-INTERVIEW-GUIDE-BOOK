// "Practical view": a concept explained as a real feature, with a flow diagram,
// step-by-step build, mistakes and a short interview answer.
// Content lives in src/content-practical/*.md (front matter + markdown).

export type FlowNode =
  | { kind: 'step'; title: string; sub?: string; note?: string; tone: 'plain' | 'warn' | 'ok' | 'bad' | 'info' | 'decision' }
  | { kind: 'branch'; options: { label: string; title: string; sub?: string; tone: 'ok' | 'bad' | 'plain' }[]; note?: string }

export type PBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'code'; lang: string; code: string }
  | { type: 'flow'; nodes: FlowNode[] }
  | { type: 'quote'; text: string }

export type PSection = { title: string; blocks: PBlock[] }

export type Practical = {
  id: string
  title: string
  tech: string
  topic: string
  summary: string
  minutes: number
  sections: PSection[]
}

function parseFlow(src: string): FlowNode[] {
  const nodes: FlowNode[] = []
  for (const raw of src.split('\n')) {
    let line = raw.trim()
    if (!line) continue
    let note: string | undefined
    const ni = line.indexOf(' :: ')
    if (ni !== -1) {
      note = line.slice(ni + 4).trim()
      line = line.slice(0, ni).trim()
    }
    if (line.includes(' || ')) {
      const options = line.split(' || ').map((part) => {
        const m = part.match(/^([A-Za-z0-9 ]+):\s*(.*)$/)
        const label = m ? m[1].trim() : ''
        const rest = m ? m[2] : part
        const [title, sub] = rest.split(' | ').map((x) => x.trim())
        const tone: 'ok' | 'bad' | 'plain' = /^(yes|true|success|ok)$/i.test(label) ? 'ok' : /^(no|false|error|fail)/i.test(label) ? 'bad' : 'plain'
        return { label, title, sub, tone }
      })
      nodes.push({ kind: 'branch', options, note })
      continue
    }
    let tone: 'plain' | 'warn' | 'ok' | 'bad' | 'info' | 'decision' = 'plain'
    const t = line.match(/^!(warn|ok|bad|info)\s+/)
    if (t) {
      tone = t[1] as typeof tone
      line = line.slice(t[0].length)
    } else if (line.startsWith('?')) {
      tone = 'decision'
      line = line.slice(1).trim()
    }
    const [title, sub] = line.split(' | ').map((x) => x.trim())
    nodes.push({ kind: 'step', title, sub, note, tone })
  }
  return nodes
}

function parseBlocks(body: string): PBlock[] {
  const blocks: PBlock[] = []
  const lines = body.split('\n')
  let i = 0
  let para: string[] = []
  const flush = () => {
    if (para.length) blocks.push({ type: 'p', text: para.join(' ').trim() })
    para = []
  }
  while (i < lines.length) {
    const line = lines[i]
    const fence = line.match(/^```(\w*)\s*$/)
    if (fence) {
      flush()
      const lang = fence[1] || 'text'
      const buf: string[] = []
      i++
      while (i < lines.length && !/^```\s*$/.test(lines[i])) buf.push(lines[i++])
      i++
      blocks.push(lang === 'flow' ? { type: 'flow', nodes: parseFlow(buf.join('\n')) } : { type: 'code', lang, code: buf.join('\n') })
      continue
    }
    if (/^###\s+/.test(line)) {
      flush()
      blocks.push({ type: 'h', text: line.replace(/^###\s+/, '').trim() })
      i++
      continue
    }
    if (/^\s*(-|\d+\.)\s+/.test(line)) {
      flush()
      const ordered = /^\s*\d+\./.test(line)
      const items: string[] = []
      while (i < lines.length && /^\s*(-|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*(-|\d+\.)\s+/, '').trim())
        i++
      }
      blocks.push({ type: 'list', ordered, items })
      continue
    }
    if (/^>\s?/.test(line)) {
      flush()
      const buf: string[] = []
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''))
      blocks.push({ type: 'quote', text: buf.join(' ').trim() })
      continue
    }
    if (!line.trim()) {
      flush()
      i++
      continue
    }
    para.push(line.trim())
    i++
  }
  flush()
  return blocks
}

export function parsePractical(raw: string): Practical {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!m) throw new Error('Practical view needs front matter')
  const meta: Record<string, string> = {}
  for (const l of m[1].split('\n')) {
    const i = l.indexOf(':')
    if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim()
  }
  const sections: PSection[] = []
  for (const part of m[2].split(/^## /m).slice(1)) {
    const nl = part.indexOf('\n')
    sections.push({ title: part.slice(0, nl).trim(), blocks: parseBlocks(part.slice(nl + 1)) })
  }
  return {
    id: meta.id,
    title: meta.title,
    tech: meta.tech,
    topic: meta.topic,
    summary: meta.summary ?? '',
    minutes: Number(meta.minutes ?? 5),
    sections,
  }
}

const files = import.meta.glob('../content-practical/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

export const PRACTICALS: Practical[] = Object.keys(files)
  .sort()
  .map((k) => parsePractical(files[k]))

export const practicalForTopic = (slug: string) => PRACTICALS.filter((p) => p.topic === slug)
