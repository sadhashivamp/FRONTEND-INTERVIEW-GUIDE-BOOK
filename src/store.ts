import { useCallback, useEffect, useState } from 'react'

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable — progress lives for this session only */
  }
}

export function usePersistent<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))
  useEffect(() => write(key, value), [key, value])
  return [value, setValue] as const
}

export function useProgress() {
  const [learned, setLearned] = usePersistent<string[]>('fig-learned', [])
  const [tasks, setTasks] = usePersistent<string[]>('fig-tasks', [])
  const [lastTopic, setLastTopic] = usePersistent<string | null>('fig-last', null)

  const toggleLearned = useCallback(
    (slug: string) => setLearned((l) => (l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug])),
    [setLearned],
  )
  const toggleTask = useCallback(
    (id: string) => setTasks((t) => (t.includes(id) ? t.filter((s) => s !== id) : [...t, id])),
    [setTasks],
  )
  return { learned, toggleLearned, tasks, toggleTask, lastTopic, setLastTopic }
}

export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('fig-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))] as const
}

export function useHashRoute() {
  const get = () => decodeURIComponent(location.hash.replace(/^#\/?/, ''))
  const [route, setRoute] = useState(get)
  useEffect(() => {
    const on = () => setRoute(get())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return route
}
