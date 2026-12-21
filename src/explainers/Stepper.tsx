import { useEffect, useState } from 'react'

export function useStepper(total: number, delay = 1800) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    if (step >= total - 1) {
      setPlaying(false)
      return
    }
    const id = setTimeout(() => setStep((s) => s + 1), delay)
    return () => clearTimeout(id)
  }, [playing, step, total, delay])

  return {
    step,
    total,
    playing,
    next: () => setStep((s) => Math.min(total - 1, s + 1)),
    prev: () => setStep((s) => Math.max(0, s - 1)),
    reset: () => {
      setPlaying(false)
      setStep(0)
    },
    toggle: () => {
      if (step >= total - 1) setStep(0)
      setPlaying((p) => !p)
    },
  }
}

export function StepControls({
  step,
  total,
  playing,
  next,
  prev,
  reset,
  toggle,
}: ReturnType<typeof useStepper>) {
  return (
    <div className="ex-controls">
      <button className="btn btn--ghost" onClick={prev} disabled={step === 0}>
        ← Back
      </button>
      <button className="btn btn--primary" onClick={toggle}>
        {playing ? '❚❚ Pause' : step >= total - 1 ? '↺ Play again' : '▶ Play'}
      </button>
      <button className="btn btn--ghost" onClick={next} disabled={step >= total - 1}>
        Next →
      </button>
      <button className="link-btn" onClick={reset}>
        Restart
      </button>
      <div className="ex-dots" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i <= step ? 'on' : ''} />
        ))}
      </div>
    </div>
  )
}
