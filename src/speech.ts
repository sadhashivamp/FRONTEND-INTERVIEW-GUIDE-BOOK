// Read-aloud using the browser's built-in speech synthesis (free, works offline, no server).
import { useSyncExternalStore } from 'react'
import type { Block, Section, Topic } from './content'

export type Chunk = { key: string; section: string; text: string }

export type SpeechState = {
  status: 'idle' | 'playing' | 'paused'
  key: string | null // chunk being read
  section: string | null
  scope: 'topic' | 'section' | null
  rate: number
  voiceURI: string | null
}

export const supported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

const SETTINGS_KEY = 'fig-speech'

function loadSettings(): { rate: number; voiceURI: string | null } {
  try {
    const s = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}')
    return { rate: typeof s.rate === 'number' ? s.rate : 1, voiceURI: typeof s.voiceURI === 'string' ? s.voiceURI : null }
  } catch {
    return { rate: 1, voiceURI: null }
  }
}

let state: SpeechState = { status: 'idle', key: null, section: null, scope: null, ...loadSettings() }
const listeners = new Set<() => void>()
function set(patch: Partial<SpeechState>) {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
  if ('rate' in patch || 'voiceURI' in patch) {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({ rate: state.rate, voiceURI: state.voiceURI }))
    } catch {
      /* ignore */
    }
  }
}

export function useSpeech(): SpeechState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => state,
    () => state,
  )
}

// ---------- voices ----------
let voices: SpeechSynthesisVoice[] = []
const voiceListeners = new Set<() => void>()
function refreshVoices() {
  if (!supported) return
  voices = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang))
  voiceListeners.forEach((l) => l())
}
if (supported) {
  refreshVoices()
  speechSynthesis.addEventListener?.('voiceschanged', refreshVoices)
}
export function useVoices(): SpeechSynthesisVoice[] {
  return useSyncExternalStore(
    (l) => {
      voiceListeners.add(l)
      return () => voiceListeners.delete(l)
    },
    () => voices,
    () => voices,
  )
}
function pickVoice(): SpeechSynthesisVoice | undefined {
  if (state.voiceURI) {
    const v = voices.find((x) => x.voiceURI === state.voiceURI)
    if (v) return v
  }
  // prefer an Indian English voice, then the device's default English voice
  return (
    voices.find((v) => /en[-_]IN/i.test(v.lang)) ??
    voices.find((v) => v.default) ??
    voices.find((v) => /en[-_](US|GB)/i.test(v.lang)) ??
    voices[0]
  )
}

// ---------- making text sound right ----------
export function speakable(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*|__/g, '')
    .replace(/\p{Extended_Pictographic}\uFE0F?/gu, '')
    .replace(/===/g, ' triple equals ')
    .replace(/!==/g, ' not triple equals ')
    .replace(/==/g, ' double equals ')
    .replace(/!=/g, ' not equals ')
    .replace(/=>/g, ' arrow ')
    .replace(/→|->/g, ', ')
    .replace(/←/g, ', ')
    .replace(/&&/g, ' and ')
    .replace(/\|\|/g, ' or ')
    .replace(/\?\?/g, ' nullish coalescing ')
    .replace(/\be\.g\./gi, 'for example')
    .replace(/\bi\.e\./gi, 'that is')
    .replace(/\betc\./gi, 'etcetera')
    .replace(/\bvs\.?(?=\s)/gi, 'versus')
    .replace(/&/g, ' and ')
    .replace(/\s*\/\s*/g, ' ')
    .replace(/[<>{}[\]|#*_~^]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function blockSpeech(b: Block): string {
  switch (b.type) {
    case 'definition':
    case 'paragraph':
      return b.text
    case 'list':
      return b.items.map((it) => it.replace(/[.;:]?\s*$/, '.')).join(' ')
    case 'table':
      return b.rows
        .map((r) => r.map((c, i) => (i === 0 || !b.head[i] ? c : `${b.head[i]}: ${c}`)).join(', ') + '.')
        .join(' ')
    case 'code':
      return 'Code example on screen.'
  }
}

export function sectionChunks(s: Section): Chunk[] {
  const out: Chunk[] = [{ key: `${s.id}:title`, section: s.id, text: s.title + '.' }]
  if (s.kind === 'questions' && s.questions) {
    s.questions.forEach((qa, i) => {
      out.push({ key: `${s.id}:q${i}`, section: s.id, text: `Question ${i + 1}. ${qa.q} ${qa.a ? 'Answer. ' + qa.a : ''}` })
    })
  } else if (s.kind === 'quiz') {
    const expl = s.blocks.filter((b) => b.type !== 'code')
    out.push({ key: `${s.id}:quiz`, section: s.id, text: 'Quiz: try the code on screen first.' })
    expl.forEach((b, i) => out.push({ key: `${s.id}:x${i}`, section: s.id, text: 'Explanation. ' + blockSpeech(b) }))
  } else if (s.kind === 'practice') {
    const items = s.blocks.flatMap((b) => (b.type === 'list' ? b.items : []))
    items.forEach((it, i) => out.push({ key: `${s.id}:t${i}`, section: s.id, text: `Task ${i + 1}. ${it}` }))
  } else {
    s.blocks.forEach((b, i) => {
      const t = blockSpeech(b)
      // several code blocks in a row only need one mention
      if (b.type === 'code' && i > 0 && s.blocks[i - 1].type === 'code') return
      out.push({ key: `${s.id}:${i}`, section: s.id, text: t })
    })
  }
  return out.map((c) => ({ ...c, text: speakable(c.text) })).filter((c) => c.text)
}

export function topicChunks(t: Topic): Chunk[] {
  const intro: Chunk = { key: 'intro', section: 'intro', text: speakable([t.title + '.', ...t.intro].join(' ')) }
  return [intro, ...t.sections.flatMap(sectionChunks)]
}

// ---------- player ----------
// Chrome stops long utterances after ~15 s, so each chunk is spoken one sentence at a time.
function sentences(text: string): string[] {
  const parts = text.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) ?? [text]
  const out: string[] = []
  for (const p of parts) {
    let s = p.trim()
    while (s.length > 220) {
      const cut = s.lastIndexOf(',', 220) > 80 ? s.lastIndexOf(',', 220) + 1 : s.lastIndexOf(' ', 220)
      out.push(s.slice(0, cut > 0 ? cut : 220))
      s = s.slice(cut > 0 ? cut : 220).trim()
    }
    if (s) out.push(s)
  }
  return out
}

let queue: Chunk[] = []
let chunkIndex = 0
let sentenceIndex = 0
let current: SpeechSynthesisUtterance | null = null // kept so Chrome doesn't garbage-collect it mid-speech
let generation = 0

function speakCurrent() {
  if (!supported) return
  const gen = ++generation
  speechSynthesis.cancel()
  const chunk = queue[chunkIndex]
  if (!chunk) {
    stop()
    return
  }
  const parts = sentences(chunk.text)
  if (sentenceIndex >= parts.length) {
    chunkIndex++
    sentenceIndex = 0
    speakCurrent()
    return
  }
  set({ status: 'playing', key: chunk.key, section: chunk.section })
  const u = new SpeechSynthesisUtterance(parts[sentenceIndex])
  const voice = pickVoice()
  if (voice) {
    u.voice = voice
    u.lang = voice.lang
  } else u.lang = 'en-IN'
  u.rate = state.rate
  u.onend = () => {
    if (gen !== generation) return
    sentenceIndex++
    speakCurrent()
  }
  u.onerror = (e) => {
    if (gen !== generation || e.error === 'interrupted' || e.error === 'canceled') return
    sentenceIndex++
    speakCurrent()
  }
  current = u
  // a short delay after cancel() avoids a Chrome bug where the next utterance is dropped
  window.setTimeout(() => {
    if (gen === generation) speechSynthesis.speak(u)
  }, 60)
}

export function play(chunks: Chunk[], scope: 'topic' | 'section', startKey?: string) {
  if (!supported || !chunks.length) return
  queue = chunks
  chunkIndex = Math.max(0, startKey ? chunks.findIndex((c) => c.key === startKey) : 0)
  sentenceIndex = 0
  set({ scope })
  speakCurrent()
}

export function pause() {
  if (state.status !== 'playing') return
  generation++ // ignore the end event from cancel()
  speechSynthesis.cancel()
  set({ status: 'paused' })
}

export function resume() {
  if (state.status !== 'paused') return
  speakCurrent() // restarts the sentence that was interrupted
}

export function stop() {
  generation++
  if (supported) speechSynthesis.cancel()
  current = null
  queue = []
  set({ status: 'idle', key: null, section: null, scope: null })
}

export function skipSection(dir: 1 | -1) {
  if (!queue.length) return
  const sec = queue[chunkIndex]?.section
  let i = chunkIndex
  if (dir === 1) {
    while (i < queue.length && queue[i].section === sec) i++
    if (i >= queue.length) return stop()
  } else {
    // go to the start of this section, or the previous one if already near its start
    while (i > 0 && queue[i - 1].section === sec) i--
    if (chunkIndex - i <= 1 && i > 0) {
      const prev = queue[i - 1].section
      i--
      while (i > 0 && queue[i - 1].section === prev) i--
    }
  }
  chunkIndex = i
  sentenceIndex = 0
  speakCurrent()
}

export function setRate(rate: number) {
  set({ rate })
  if (state.status === 'playing') speakCurrent()
}

export function setVoice(voiceURI: string | null) {
  set({ voiceURI })
  if (state.status === 'playing') speakCurrent()
}

export function currentVoiceURI(): string | undefined {
  return pickVoice()?.voiceURI
}

// the utterance being spoken (kept referenced on purpose)
export const speakingUtterance = () => current
