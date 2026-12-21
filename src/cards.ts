// Flashcards built from the guide (definitions + interview questions) with spaced repetition.
import { useSyncExternalStore } from 'react'
import { techs, topics, type TechId } from './content'
import { logActivity } from './userdata'

export type Card = {
  id: string
  tech: TechId
  topic: string // topic slug
  topicTitle: string
  section: string
  kind: 'definition' | 'question'
  front: string
  back: string
}

export type Grade = 0 | 1 | 2 | 3 // again, hard, good, easy

export type CardState = {
  due: number // ms timestamp
  interval: number // days (0 while learning)
  ease: number
  reps: number
  lapses: number
  last: number
}

const MIN = 60_000
const DAY = 86_400_000

// short stable hash so ids survive small reorderings of the notes
export function hash(s: string): string {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}

export const cards: Card[] = (() => {
  const out: Card[] = []
  const seen = new Set<string>()
  for (const t of topics) {
    for (const s of t.sections) {
      if (s.kind === 'questions') {
        for (const qa of s.questions ?? []) {
          if (!qa.a) continue
          const id = `${t.slug}:q:${hash(qa.q)}`
          if (seen.has(id)) continue
          seen.add(id)
          out.push({ id, tech: t.tech, topic: t.slug, topicTitle: t.title, section: s.id, kind: 'question', front: qa.q, back: qa.a })
        }
      } else if (s.kind !== 'quiz' && s.kind !== 'practice') {
        const defs = s.blocks.filter((b) => b.type === 'definition')
        if (!defs.length) continue
        const back = defs.map((d) => (d.type === 'definition' ? d.text : '')).join('\n\n')
        const id = `${t.slug}:d:${s.id}`
        if (seen.has(id)) continue
        seen.add(id)
        out.push({ id, tech: t.tech, topic: t.slug, topicTitle: t.title, section: s.id, kind: 'definition', front: s.title, back })
      }
    }
  }
  return out
})()

export const cardById = new Map(cards.map((c) => [c.id, c]))

// ---------- saved progress ----------
const KEY = 'fig-cards'
const SETTINGS_KEY = 'fig-cards-settings'

export type CardSettings = { newPerDay: number; techs: TechId[] }
type Store = { states: Record<string, CardState>; newToday: { day: string; count: number }; settings: CardSettings }

const today = () => new Date().toLocaleDateString('en-CA') // yyyy-mm-dd in local time

function load(): Store {
  let states: Record<string, CardState> = {}
  let newToday = { day: today(), count: 0 }
  let settings: CardSettings = { newPerDay: 20, techs: techs.map((t) => t.id) }
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (raw && typeof raw === 'object') {
      states = raw.states ?? {}
      if (raw.newToday?.day === today()) newToday = raw.newToday
    }
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? 'null')
    if (s && typeof s.newPerDay === 'number' && Array.isArray(s.techs)) settings = s
  } catch {
    /* fresh start */
  }
  return { states, newToday, settings }
}

let store = load()
const listeners = new Set<() => void>()
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ states: store.states, newToday: store.newToday }))
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(store.settings))
  } catch {
    /* storage full or blocked */
  }
  listeners.forEach((l) => l())
}

export function useCardStore(): Store {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => store,
    () => store,
  )
}

export function setSettings(patch: Partial<CardSettings>) {
  store = { ...store, settings: { ...store.settings, ...patch } }
  save()
}

export function resetProgress() {
  store = { ...store, states: {}, newToday: { day: today(), count: 0 } }
  save()
}

// ---------- scheduling (a simplified version of Anki's SM-2) ----------
export function schedule(prev: CardState | undefined, grade: Grade, now = Date.now()): CardState {
  const s: CardState = prev ? { ...prev } : { due: now, interval: 0, ease: 2.5, reps: 0, lapses: 0, last: now }
  const learning = s.interval === 0
  if (grade === 0) {
    if (!learning) s.lapses++
    s.interval = 0
    s.ease = Math.max(1.3, s.ease - 0.2)
    s.due = now + 1 * MIN
  } else if (learning) {
    // first steps: hard → 10 min, good → 1 day, easy → 4 days
    if (grade === 1) {
      s.due = now + 10 * MIN
    } else {
      s.interval = grade === 2 ? 1 : 4
      s.due = now + s.interval * DAY
    }
  } else {
    // keep Hard < Good < Easy so each button means something different
    const hard = Math.max(1, Math.round(s.interval * 1.2))
    const good = Math.max(hard + 1, Math.round(s.interval * s.ease))
    const easy = Math.max(good + 1, Math.round(s.interval * s.ease * 1.3))
    if (grade === 1) {
      s.interval = hard
      s.ease = Math.max(1.3, s.ease - 0.15)
    } else if (grade === 2) {
      s.interval = good
    } else {
      s.interval = easy
      s.ease += 0.15
    }
    s.interval = Math.min(s.interval, 365)
    s.due = now + s.interval * DAY
  }
  s.reps++
  s.last = now
  return s
}

export function intervalLabel(prev: CardState | undefined, grade: Grade): string {
  const now = Date.now()
  const ms = schedule(prev, grade, now).due - now
  if (ms < 60 * MIN) return `${Math.max(1, Math.round(ms / MIN))} min`
  const days = Math.round(ms / DAY)
  if (days < 31) return `${days} day${days === 1 ? '' : 's'}`
  const months = Math.round(days / 30)
  return months < 12 ? `${months} mo` : `${(days / 365).toFixed(1)} yr`
}

export function grade(id: string, g: Grade) {
  logActivity(1)
  const prev = store.states[id]
  const next = schedule(prev, g)
  const newToday = !prev ? { day: today(), count: (store.newToday.day === today() ? store.newToday.count : 0) + 1 } : store.newToday
  store = { ...store, states: { ...store.states, [id]: next }, newToday }
  save()
}

export function undoGrade(id: string, prev: CardState | undefined, newToday: Store['newToday']) {
  const states = { ...store.states }
  if (prev) states[id] = prev
  else delete states[id]
  store = { ...store, states, newToday }
  save()
}

// ---------- what to study ----------
export type Filter = { techs?: TechId[]; topic?: string }

export function cardsFor(f: Filter): Card[] {
  if (f.topic) return cards.filter((c) => c.topic === f.topic)
  const set = new Set(f.techs ?? store.settings.techs)
  return cards.filter((c) => set.has(c.tech))
}

export function counts(list: Card[], s: Store = store, now = Date.now()) {
  let due = 0
  let fresh = 0
  let learned = 0
  let mature = 0
  for (const c of list) {
    const st = s.states[c.id]
    if (!st) fresh++
    else {
      learned++
      if (st.interval >= 21) mature++
      if (st.due <= now) due++
    }
  }
  const newLeft = Math.max(0, s.settings.newPerDay - (s.newToday.day === today() ? s.newToday.count : 0))
  return { total: list.length, due, fresh, learned, mature, newLeft, newToShow: Math.min(fresh, newLeft) }
}

// Due cards first (most overdue first), then new cards in the order of the guide.
export function buildSession(list: Card[], opts: { ignoreNewLimit?: boolean } = {}): Card[] {
  const now = Date.now()
  const due = list
    .filter((c) => store.states[c.id] && store.states[c.id].due <= now)
    .sort((a, b) => store.states[a.id].due - store.states[b.id].due)
  const fresh = list.filter((c) => !store.states[c.id])
  const { newLeft } = counts(list)
  return [...due, ...fresh.slice(0, opts.ignoreNewLimit ? fresh.length : newLeft)]
}

export function stateOf(id: string): CardState | undefined {
  return store.states[id]
}

export function newTodaySnapshot() {
  return store.newToday
}

export function dueSoon(list: Card[]): number | null {
  // when the next learning card (due within the hour) comes back
  const now = Date.now()
  let min: number | null = null
  for (const c of list) {
    const st = store.states[c.id]
    if (st && st.due > now && st.due - now < 60 * MIN && (min === null || st.due < min)) min = st.due
  }
  return min
}

// Put cards in today's review (used by the mock interview for questions you missed).
export function markForReview(ids: string[]) {
  const now = Date.now()
  const states = { ...store.states }
  for (const id of ids) {
    const prev = states[id]
    states[id] = prev
      ? { ...prev, due: now, interval: 0, ease: Math.max(1.3, prev.ease - 0.2) }
      : { due: now, interval: 0, ease: 2.5, reps: 0, lapses: 0, last: now }
  }
  store = { ...store, states }
  save()
}
