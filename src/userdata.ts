// Personal study data kept in this browser: activity (streak), weak spots, bookmarks, notes,
// study plan and quick revision mode. Every key starts with "fig-" so backup can find it.
import { useSyncExternalStore } from 'react'

const listeners = new Map<string, Set<() => void>>()
const cache = new Map<string, unknown>()

function read<T>(key: string, fallback: T): T {
  if (cache.has(key)) return cache.get(key) as T
  let value = fallback
  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) value = JSON.parse(raw) as T
  } catch {
    /* bad JSON or blocked storage */
  }
  cache.set(key, value)
  return value
}

function write<T>(key: string, value: T) {
  cache.set(key, value)
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked */
  }
  listeners.get(key)?.forEach((l) => l())
}

function useKey<T>(key: string, fallback: T): T {
  return useSyncExternalStore(
    (l) => {
      if (!listeners.has(key)) listeners.set(key, new Set())
      listeners.get(key)!.add(l)
      return () => listeners.get(key)!.delete(l)
    },
    () => read(key, fallback),
    () => fallback,
  )
}

// ---------- dates ----------
export const dayKey = (d = new Date()) => d.toLocaleDateString('en-CA') // yyyy-mm-dd, local time
export const addDays = (d: Date, n: number) => {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}

// ---------- activity (for the streak and calendar) ----------
export type Activity = Record<string, number> // day → number of study actions
const ACTIVITY = 'fig-activity'
const EMPTY_ACTIVITY: Activity = {}

export function logActivity(points = 1) {
  const a = read<Activity>(ACTIVITY, EMPTY_ACTIVITY)
  const k = dayKey()
  write(ACTIVITY, { ...a, [k]: (a[k] ?? 0) + points })
}

// count a topic visit only once per topic per day
const visited = new Set<string>()
export function logTopicVisit(slug: string) {
  const k = `${dayKey()}:${slug}`
  if (visited.has(k)) return
  visited.add(k)
  logActivity(1)
}

export const useActivity = () => useKey<Activity>(ACTIVITY, EMPTY_ACTIVITY)

export function streaks(a: Activity) {
  let current = 0
  let d = new Date()
  if (!a[dayKey(d)]) d = addDays(d, -1) // today not studied yet: the streak can still continue
  while (a[dayKey(d)]) {
    current++
    d = addDays(d, -1)
  }
  const days = Object.keys(a).filter((k) => a[k] > 0).sort()
  let best = 0
  let run = 0
  let prev: string | null = null
  for (const k of days) {
    run = prev && dayKey(addDays(new Date(prev + 'T12:00:00'), 1)) === k ? run + 1 : 1
    best = Math.max(best, run)
    prev = k
  }
  return { current, best, studiedToday: !!a[dayKey()], totalDays: days.length }
}

// ---------- weak spots: question card ids marked "I don't know yet" ----------
const WEAK = 'fig-weak'
const EMPTY_LIST: string[] = []
export const useWeak = () => useKey<string[]>(WEAK, EMPTY_LIST)
export function toggleWeak(id: string, on?: boolean) {
  const list = read<string[]>(WEAK, EMPTY_LIST)
  const has = list.includes(id)
  const want = on ?? !has
  if (want === has) return
  write(WEAK, want ? [...list, id] : list.filter((x) => x !== id))
}

// ---------- bookmarks and notes (by "topicSlug#sectionId") ----------
const BOOKMARKS = 'fig-bookmarks'
const NOTES = 'fig-notes'
const EMPTY_NOTES: Record<string, { text: string; updated: number }> = {}
export const useBookmarks = () => useKey<string[]>(BOOKMARKS, EMPTY_LIST)
export const useNotes = () => useKey<Record<string, { text: string; updated: number }>>(NOTES, EMPTY_NOTES)
export function toggleBookmark(key: string) {
  const list = read<string[]>(BOOKMARKS, EMPTY_LIST)
  write(BOOKMARKS, list.includes(key) ? list.filter((x) => x !== key) : [key, ...list])
}
export function saveNote(key: string, text: string) {
  const notes = { ...read(NOTES, EMPTY_NOTES) }
  if (text.trim()) notes[key] = { text, updated: Date.now() }
  else delete notes[key]
  write(NOTES, notes)
}

// ---------- quick revision mode ----------
const REVISION = 'fig-revision'
export const useRevisionMode = () => useKey<boolean>(REVISION, false)
export const setRevisionMode = (on: boolean) => write(REVISION, on)

// ---------- study plan ----------
export type Plan = { created: string; examDate: string; techs: string[]; days: string[][] } // days[i] = topic slugs
const PLAN = 'fig-plan'
export const usePlan = () => useKey<Plan | null>(PLAN, null)
export const savePlan = (p: Plan | null) => write(PLAN, p)

// ---------- backup ----------
const SKIP = /^fig-(playground-handoff|react-handoff|html-handoff)$/
export function exportBackup(): string {
  const data: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!
    if (k.startsWith('fig-') && !SKIP.test(k)) data[k] = localStorage.getItem(k)!
  }
  return JSON.stringify({ app: 'frontend-interview-guide', version: 1, exported: new Date().toISOString(), data }, null, 1)
}

export function importBackup(json: string): number {
  const parsed = JSON.parse(json)
  if (!parsed || parsed.app !== 'frontend-interview-guide' || typeof parsed.data !== 'object') {
    throw new Error("This file isn't a Frontend Interview Guide backup.")
  }
  const entries = Object.entries(parsed.data as Record<string, unknown>).filter(
    ([k, v]) => k.startsWith('fig-') && typeof v === 'string',
  ) as [string, string][]
  // replace: remove current fig-* data first
  const old: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!
    if (k.startsWith('fig-')) old.push(k)
  }
  old.forEach((k) => localStorage.removeItem(k))
  entries.forEach(([k, v]) => localStorage.setItem(k, v))
  return entries.length
}
