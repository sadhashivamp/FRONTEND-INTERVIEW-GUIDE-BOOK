import { useEffect, useRef, useState } from 'react'

const WINDOW_MS = 6000 // how much time the lanes show
const DELAY = 500

type Lanes = { events: number[]; debounced: number[]; throttled: number[] }

export default function DebounceThrottle() {
  const [now, setNow] = useState(() => performance.now())
  const lanes = useRef<Lanes>({ events: [], debounced: [], throttled: [] })
  const debounceTimer = useRef<number | undefined>(undefined)
  const lastThrottle = useRef(-Infinity)
  const [delay, setDelay] = useState(DELAY)
  const lastMove = useRef(0)

  // redraw ~30 times a second while the page is open
  useEffect(() => {
    let raf = 0
    let last = 0
    const loop = (t: number) => {
      if (t - last > 33) {
        last = t
        const cutoff = t - WINDOW_MS
        const l = lanes.current
        l.events = l.events.filter((x) => x > cutoff)
        l.debounced = l.debounced.filter((x) => x > cutoff)
        l.throttled = l.throttled.filter((x) => x > cutoff)
        setNow(t)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(debounceTimer.current)
    }
  }, [])

  const fire = () => {
    const t = performance.now()
    const l = lanes.current
    l.events.push(t)
    // debounce: restart the timer on every event
    clearTimeout(debounceTimer.current)
    debounceTimer.current = window.setTimeout(() => l.debounced.push(performance.now()), delay)
    // throttle: run now if enough time passed since the last run
    if (t - lastThrottle.current >= delay) {
      lastThrottle.current = t
      l.throttled.push(t)
    }
  }

  const onMove = () => {
    const t = performance.now()
    if (t - lastMove.current < 40) return // keep the dots readable
    lastMove.current = t
    fire()
  }

  const x = (t: number) => `${100 - ((now - t) / WINDOW_MS) * 100}%`
  const l = lanes.current

  const lane = (title: string, items: number[], cls: string, hint: string) => (
    <div className="dt-lane">
      <div className="dt-lane__label">
        <strong>{title}</strong>
        <span>
          {items.length} call{items.length === 1 ? '' : 's'}. {hint}
        </span>
      </div>
      <div className="dt-lane__track">
        {items.map((t, i) => (
          <span key={t + '-' + i} className={`dt-dot ${cls}`} style={{ left: x(t) }} />
        ))}
      </div>
    </div>
  )

  return (
    <div className="ex dt">
      <div className="dt-pad" onPointerMove={onMove} onClick={fire} role="button" tabIndex={0} onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), fire())}>
        Move your mouse or finger here, or press the button / Space quickly. Then stop and watch.
      </div>
      <div className="dt-bar">
        <button className="btn btn--primary" onClick={fire}>
          Fire an event
        </button>
        <label>
          Delay{' '}
          <select value={delay} onChange={(e) => setDelay(Number(e.target.value))}>
            {[250, 500, 1000].map((d) => (
              <option key={d} value={d}>
                {d} ms
              </option>
            ))}
          </select>
        </label>
      </div>
      {lane('Raw events', l.events, 'dt-dot--event', 'Every scroll, keypress or mouse move.')}
      {lane('Debounced', l.debounced, 'dt-dot--debounce', `Runs once, ${delay} ms after the events STOP.`)}
      {lane('Throttled', l.throttled, 'dt-dot--throttle', `Runs at most once every ${delay} ms WHILE events keep coming.`)}
      <p className="ex-note">
        <strong>Debounce</strong> waits for a pause, so it suits search boxes and auto-save. <strong>Throttle</strong> runs at a steady rate during
        continuous events, so it suits scroll, resize and drag handlers.
      </p>
    </div>
  )
}
