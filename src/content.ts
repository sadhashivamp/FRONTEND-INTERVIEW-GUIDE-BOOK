// Parses the topic notes (exported from the Notion guide as markdown) into structured data.

export type Block =
  | { type: 'definition'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }

export type SectionKind = 'concept' | 'compare' | 'example' | 'revision' | 'questions' | 'practice' | 'quiz'

export interface QA {
  q: string
  a?: string
}

export interface Section {
  id: string
  title: string
  kind: SectionKind
  mustKnow: boolean
  modern: boolean
  blocks: Block[]
  questions?: QA[]
}

export type TechId =
  | 'html'
  | 'css'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'redux'
  | 'nextjs'
  | 'testing'
  | 'git'
  | 'dsa'
  | 'python'
  | 'numpy'
  | 'pandas'
  | 'sql'
  | 'senior'

export interface Topic {
  tech: TechId
  slug: string
  number: number
  title: string
  part: string
  intro: string[]
  sections: Section[]
  searchText: string
  minutes: number
}

interface TechDef {
  id: TechId
  name: string
  short: string
  label: string
  badge: { bg: string; fg: string }
  folder: string
  parts: { name: string; upTo: number }[]
}

const TECH_DEFS: TechDef[] = [
  {
    id: 'html',
    name: 'HTML',
    short: 'H',
    label: 'HTML',
    badge: { bg: '#FFE4D6', fg: '#9A3412' },
    folder: 'html',
    parts: [
      { name: 'Foundations', upTo: 3 },
      { name: 'Forms, media & accessibility', upTo: 6 },
      { name: 'SEO & browser APIs', upTo: 8 },
      { name: 'Interview practice', upTo: 9 },
    ],
  },
  {
    id: 'css',
    name: 'CSS',
    short: 'C',
    label: 'CSS',
    badge: { bg: '#EDE3FF', fg: '#5B21B6' },
    folder: 'css',
    parts: [
      { name: 'Foundations', upTo: 3 },
      { name: 'Layout', upTo: 6 },
      { name: 'Styling in practice', upTo: 9 },
      { name: 'Interview practice', upTo: 10 },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    short: 'JS',
    label: 'JS',
    badge: { bg: '#FFF3B0', fg: '#5C4A00' },
    folder: 'js',
    parts: [
      { name: 'Foundations', upTo: 8 },
      { name: 'Functions & scope', upTo: 15 },
      { name: 'Working with data', upTo: 22 },
      { name: 'Async JavaScript', upTo: 27 },
      { name: 'Browser & DOM', upTo: 34 },
      { name: 'Interview practice', upTo: 39 },
    ],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    short: 'TS',
    label: 'TS',
    badge: { bg: '#DCE8FF', fg: '#1E4FA8' },
    folder: 'ts',
    parts: [
      { name: 'Getting started', upTo: 4 },
      { name: 'Typing your code', upTo: 7 },
      { name: 'Advanced TypeScript', upTo: 11 },
      { name: 'TypeScript in practice', upTo: 14 },
    ],
  },
  {
    id: 'react',
    name: 'React',
    short: 'R',
    label: 'React',
    badge: { bg: '#D9F6FB', fg: '#0E6476' },
    folder: 'react',
    parts: [
      { name: 'Foundations', upTo: 5 },
      { name: 'Hooks & lifecycle', upTo: 9 },
      { name: 'Building apps', upTo: 12 },
      { name: 'Advanced React', upTo: 16 },
      { name: 'Interview practice', upTo: 18 },
      { name: 'Machine coding round', upTo: 25 },
    ],
  },
  {
    id: 'redux',
    name: 'Redux Toolkit',
    short: 'RTK',
    label: 'Redux',
    badge: { bg: '#EEE5FA', fg: '#6B3FA0' },
    folder: 'redux',
    parts: [
      { name: 'Core concepts', upTo: 4 },
      { name: 'Async & server data', upTo: 6 },
      { name: 'Best practices & interview', upTo: 8 },
    ],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    short: 'N',
    label: 'Next',
    badge: { bg: '#E7E9EE', fg: '#1D2939' },
    folder: 'next',
    parts: [
      { name: 'Foundations', upTo: 3 },
      { name: 'Rendering & data', upTo: 6 },
      { name: 'Production', upTo: 9 },
      { name: 'Interview practice', upTo: 10 },
    ],
  },
  {
    id: 'testing',
    name: 'Unit Testing',
    short: 'UT',
    label: 'Tests',
    badge: { bg: '#DDF3E5', fg: '#1E6B3F' },
    folder: 'testing',
    parts: [
      { name: 'Testing basics', upTo: 3 },
      { name: 'Testing React apps', upTo: 6 },
      { name: 'Strategy & interview', upTo: 8 },
    ],
  },
  {
    id: 'git',
    name: 'Git',
    short: 'G',
    label: 'Git',
    badge: { bg: '#FFE2DC', fg: '#A63A1F' },
    folder: 'git',
    parts: [
      { name: 'Everyday Git', upTo: 3 },
      { name: 'Fixing & advanced', upTo: 5 },
      { name: 'Interview practice', upTo: 6 },
    ],
  },
  {
    id: 'dsa',
    name: 'DSA',
    short: 'DS',
    label: 'DSA',
    badge: { bg: '#D9F1EE', fg: '#0F5E56' },
    folder: 'dsa',
    parts: [
      { name: 'Basics', upTo: 3 },
      { name: 'Core techniques', upTo: 7 },
      { name: 'Data structures', upTo: 11 },
      { name: 'Advanced', upTo: 13 },
      { name: 'Revision', upTo: 14 },
    ],
  },
  {
    id: 'python',
    name: 'Python',
    short: 'Py',
    label: 'Python',
    badge: { bg: '#FFE9C7', fg: '#8A4B00' },
    folder: 'python',
    parts: [
      { name: 'Python basics', upTo: 4 },
      { name: 'Data structures', upTo: 6 },
      { name: 'Functions & iteration', upTo: 8 },
      { name: 'Object-oriented Python', upTo: 10 },
      { name: 'Working with Python', upTo: 12 },
      { name: 'Advanced Python', upTo: 15 },
      { name: 'Practice & interview', upTo: 18 },
    ],
  },
  {
    id: 'numpy',
    name: 'NumPy',
    short: 'NP',
    label: 'NumPy',
    badge: { bg: '#E6E6FF', fg: '#3D3D99' },
    folder: 'numpy',
    parts: [
      { name: 'Arrays', upTo: 3 },
      { name: 'Working with arrays', upTo: 6 },
      { name: 'Beyond the basics', upTo: 8 },
      { name: 'Practice & interview', upTo: 10 },
    ],
  },
  {
    id: 'pandas',
    name: 'Pandas',
    short: 'PD',
    label: 'Pandas',
    badge: { bg: '#F7E1F5', fg: '#8A1F7A' },
    folder: 'pandas',
    parts: [
      { name: 'Getting started', upTo: 3 },
      { name: 'Cleaning & transforming', upTo: 6 },
      { name: 'Analysis', upTo: 10 },
      { name: 'Best practices', upTo: 11 },
      { name: 'Practice & interview', upTo: 13 },
    ],
  },
  {
    id: 'sql',
    name: 'SQL',
    short: 'SQL',
    label: 'SQL',
    badge: { bg: '#EAF1F8', fg: '#34495E' },
    folder: 'sql',
    parts: [
      { name: 'SQL basics', upTo: 3 },
      { name: 'Querying data', upTo: 7 },
      { name: 'Database design', upTo: 9 },
      { name: 'Practice & interview', upTo: 11 },
    ],
  },
  {
    id: 'senior',
    name: 'Scenario Questions',
    short: 'SQ',
    label: 'Scenario',
    badge: { bg: '#F2F4F7', fg: '#1D2939' },
    folder: 'senior',
    parts: [
      { name: 'Core & senior scenarios', upTo: 4 },
      { name: 'Everyday dev scenarios', upTo: 7 },
      { name: 'System design & behavioral', upTo: 9 },
    ],
  },
]

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function cleanTitle(raw: string) {
  const mustKnow = raw.includes('⭐')
  const modern = raw.includes('🆕')
  const title = raw
    .replace(/[🔹⭐🆕🎯✍️💡⚖️📋⚠️🧪🌍📌🔄🏁❓]/gu, '')
    .replace(/\uFE0F/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return { title, mustKnow, modern }
}

function kindFor(raw: string): SectionKind {
  if (raw.includes('❓')) return 'quiz'
  if (raw.includes('🎯')) return 'questions'
  if (raw.includes('✍')) return 'practice'
  if (raw.includes('⚖') || raw.includes('📋')) return 'compare'
  if (raw.includes('Quick Revision') || raw.includes('Best Practice') || raw.includes('🏁')) return 'revision'
  if (raw.includes('🔹')) return 'concept'
  return 'example'
}

function parseTopic(md: string, file: string): Omit<Topic, 'part' | 'tech'> {
  const number = parseInt(file.match(/(\d+)-/)![1], 10)
  const lines = md.replace(/\r/g, '').split('\n')
  let title = ''
  const intro: string[] = []
  const sections: Section[] = []
  let current: Section | null = null
  let i = 0

  const push = (b: Block) => {
    if (!current) return
    const last = current.blocks[current.blocks.length - 1]
    if (b.type === 'list' && last?.type === 'list' && last.ordered === b.ordered) {
      last.items.push(...b.items)
    } else current.blocks.push(b)
  }

  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('## ') && !title) {
      title = cleanTitle(line.slice(3)).title
    } else if (line.startsWith('### ')) {
      const raw = line.slice(4)
      const { title: t, mustKnow, modern } = cleanTitle(raw)
      let id = slugify(t) || `section-${sections.length + 1}`
      if (sections.some((s) => s.id === id)) id += `-${sections.length + 1}`
      current = { id, title: t, kind: kindFor(raw), mustKnow, modern, blocks: [] }
      sections.push(current)
    } else if (line.startsWith('```')) {
      const lang = line.slice(3).trim() || 'js'
      const buf: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++])
      push({ type: 'code', lang, code: buf.join('\n') })
    } else if (line.startsWith('> ')) {
      push({ type: 'definition', text: line.slice(2) })
    } else if (line.startsWith('- ')) {
      push({ type: 'list', ordered: false, items: [line.slice(2)] })
    } else if (/^\d+\. /.test(line)) {
      push({ type: 'list', ordered: true, items: [line.replace(/^\d+\. /, '')] })
    } else if (line.startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].startsWith('|')) {
        if (/^\|[\s|:-]+\|?$/.test(lines[i].trim())) {
          i++
          continue
        }
        rows.push(
          lines[i]
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((c) => c.trim()),
        )
        i++
      }
      i--
      push({ type: 'table', head: rows[0], rows: rows.slice(1) })
    } else if (line.trim() && line.trim() !== '---') {
      if (current) push({ type: 'paragraph', text: line })
      else intro.push(line)
    }
    i++
  }

  for (const s of sections) {
    if (s.kind === 'questions') {
      const list = s.blocks.find((b) => b.type === 'list')
      s.questions = list && list.type === 'list'
        ? list.items.map((item) => {
            const [q, ...rest] = item.split(' → ')
            return { q: q.trim(), a: rest.length ? rest.join(' → ').trim() : undefined }
          })
        : []
    }
  }

  const text = [title, ...intro, ...sections.flatMap((s) => [s.title, ...s.blocks.map(blockText)])].join(' ')
  const words = text.split(/\s+/).length
  return {
    slug: slugify(title),
    number,
    title,
    intro,
    sections,
    searchText: text.toLowerCase(),
    minutes: Math.max(2, Math.round(words / 160)),
  }
}

export function blockText(b: Block): string {
  switch (b.type) {
    case 'definition':
    case 'paragraph':
      return b.text
    case 'code':
      return b.code
    case 'list':
      return b.items.join(' ')
    case 'table':
      return [...b.head, ...b.rows.flat()].join(' ')
  }
}

const files = import.meta.glob('./content/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

export interface Tech extends TechDef {
  topics: Topic[]
  partNames: string[]
  conceptCount: number
  questionCount: number
  quizCount: number
}

export const techs: Tech[] = TECH_DEFS.map((def) => {
  const list = Object.entries(files)
    .filter(([path]) => path.split('/').slice(-2)[0] === def.folder)
    .map(([path, md]) => parseTopic(md, path.split('/').pop()!))
    .sort((a, b) => a.number - b.number)
    .map((t) => ({ ...t, tech: def.id, part: def.parts.find((p) => t.number <= p.upTo)!.name }))
  return {
    ...def,
    topics: list,
    partNames: def.parts.map((p) => p.name),
    conceptCount: list.reduce((n, t) => n + t.sections.filter((s) => s.kind === 'concept').length, 0),
    questionCount: list.reduce((n, t) => n + t.sections.reduce((m, s) => m + (s.questions?.length ?? 0), 0), 0),
    quizCount: list.reduce((n, t) => n + t.sections.filter((s) => s.kind === 'quiz').length, 0),
  }
})

// Topic slugs are global routes; prefix with the tech id if a title repeats across techs
{
  const seen = new Set<string>(techs.map((t) => t.id))
  for (const tech of techs)
    for (const t of tech.topics) {
      if (seen.has(t.slug)) t.slug = `${tech.id}-${t.slug}`
      seen.add(t.slug)
    }
}

export const topics: Topic[] = techs.flatMap((t) => t.topics)
export const techById = (id: TechId) => techs.find((t) => t.id === id)!
