import { useSyncExternalStore } from 'react'
import { FRONTEND } from './frontend'
import { DSA } from './dsa'
import type { Challenge } from './types'
import { logActivity } from '../userdata'

export const CHALLENGES: Challenge[] = [...FRONTEND, ...DSA]
export const challengeById = new Map(CHALLENGES.map((c) => [c.id, c]))

type Store = { solved: Record<string, number>; tried: Record<string, number> }
const KEY = 'fig-challenges'
const CODE_KEY = (id: string) => `fig-challenge-code:${id}`

function load(): Store {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (s && typeof s === 'object') return { solved: s.solved ?? {}, tried: s.tried ?? {} }
  } catch {
    /* fresh */
  }
  return { solved: {}, tried: {} }
}

let store = load()
const listeners = new Set<() => void>()
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(store))
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l())
}

export function useChallengeStore(): Store {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => store,
    () => store,
  )
}

export function markTried(id: string) {
  logActivity(1)
  if (store.tried[id]) return
  store = { ...store, tried: { ...store.tried, [id]: Date.now() } }
  save()
}

export function markSolved(id: string) {
  if (!store.solved[id]) logActivity(3)
  store = { ...store, solved: { ...store.solved, [id]: store.solved[id] ?? Date.now() }, tried: { ...store.tried, [id]: store.tried[id] ?? Date.now() } }
  save()
}

export function resetChallenges() {
  store = { solved: {}, tried: {} }
  for (const c of CHALLENGES) {
    try {
      localStorage.removeItem(CODE_KEY(c.id))
    } catch {
      /* ignore */
    }
  }
  save()
}

export function loadCode(c: Challenge): string {
  try {
    return localStorage.getItem(CODE_KEY(c.id)) ?? c.starter
  } catch {
    return c.starter
  }
}

export function saveCode(id: string, code: string) {
  try {
    localStorage.setItem(CODE_KEY(id), code)
  } catch {
    /* ignore */
  }
}
