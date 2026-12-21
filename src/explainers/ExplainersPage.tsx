import { lazy, Suspense } from 'react'

export const EXPLAINERS = [
  {
    id: 'event-loop',
    title: 'The JavaScript event loop',
    summary: 'Watch the call stack, Web APIs, microtask queue and task queue step by step, and see why a promise runs before setTimeout(0).',
    topic: 'synchronous-asynchronous-event-loop',
    Component: lazy(() => import('./EventLoop')),
  },
  {
    id: 'react-render',
    title: 'How React updates the screen',
    summary: 'Follow one click through trigger, render, reconciliation (diffing), commit, paint and effects.',
    topic: 'how-react-renders-under-the-hood',
    Component: lazy(() => import('./ReactRender')),
  },
  {
    id: 'debounce-throttle',
    title: 'Debounce vs throttle',
    summary: 'Fire events yourself and see live when a debounced and a throttled function actually run.',
    topic: 'debounce-throttle-memoization-currying',
    Component: lazy(() => import('./DebounceThrottle')),
  },
]

export default function ExplainersPage({ id }: { id?: string }) {
  const current = EXPLAINERS.find((e) => e.id === id)
  if (current) {
    const { Component } = current
    return (
      <div className="exp">
        <a className="btn btn--ghost fc-exit" href="#/visual">
          ← All visual explainers
        </a>
        <h1 className="exp__title">{current.title}</h1>
        <p className="fc__lede">{current.summary}</p>
        <Suspense fallback={<p>Loading…</p>}>
          <Component />
        </Suspense>
        <p className="exp__topic">
          Read the full topic: <a href={`#/${current.topic}`}>{current.title.replace(/^The /, '')}</a>
        </p>
      </div>
    )
  }
  return (
    <div className="fc">
      <header className="fc__head">
        <p className="fc__eyebrow">See it move</p>
        <h1>Visual explainers</h1>
        <p className="fc__lede">Animated, step-by-step diagrams of the concepts that are hardest to picture. Play them, or step forward and back at your own pace.</p>
      </header>
      <ul className="exp-list">
        {EXPLAINERS.map((e) => (
          <li key={e.id}>
            <a href={`#/visual/${e.id}`} className="exp-card">
              <span className="exp-card__title">{e.title}</span>
              <span className="exp-card__sum">{e.summary}</span>
              <span className="exp-card__go">Open ▶</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
