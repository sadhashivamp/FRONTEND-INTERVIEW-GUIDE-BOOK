import type { Section } from '../content'
import {
  currentVoiceURI,
  pause,
  resume,
  setRate,
  setVoice,
  skipSection,
  stop,
  useSpeech,
  useVoices,
} from '../speech'

const RATES = [0.75, 1, 1.25, 1.5, 1.75]

export function SpeakButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      className={`speak ${active ? 'speak--on' : ''}`}
      onClick={onClick}
      aria-label={active ? `Stop reading ${label}` : `Read ${label} aloud`}
      title={active ? 'Stop reading' : 'Read aloud'}
    >
      {active ? (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
          <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
          <path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
    </button>
  )
}

function shortVoiceName(v: SpeechSynthesisVoice) {
  return `${v.name.replace(/^(Microsoft|Google)\s+/, '').replace(/\s*-\s*English.*$/, '').replace(/\s*\(.*\)$/, '')} (${v.lang})`
}

export function SpeechPlayer({ sections }: { sections: Section[] }) {
  const s = useSpeech()
  const voices = useVoices()
  const title = s.section === 'intro' ? 'Introduction' : (sections.find((x) => x.id === s.section)?.title ?? '')
  const selected = s.voiceURI ?? currentVoiceURI() ?? ''

  return (
    <div className="player" role="region" aria-label="Read aloud controls">
      <div className="player__now">
        <span className="player__label">{s.status === 'paused' ? 'Paused' : 'Reading'}</span>
        <span className="player__title">{title}</span>
      </div>
      <div className="player__controls">
        {s.scope === 'topic' && (
          <button className="player__btn" onClick={() => skipSection(-1)} aria-label="Previous section" title="Previous section">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 5h2v14H6zM20 5v14l-10-7z" fill="currentColor" />
            </svg>
          </button>
        )}
        <button
          className="player__btn player__btn--main"
          onClick={() => (s.status === 'paused' ? resume() : pause())}
          aria-label={s.status === 'paused' ? 'Resume' : 'Pause'}
        >
          {s.status === 'paused' ? (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M7 5v14l12-7z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />
            </svg>
          )}
        </button>
        {s.scope === 'topic' && (
          <button className="player__btn" onClick={() => skipSection(1)} aria-label="Next section" title="Next section">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M16 5h2v14h-2zM4 5v14l10-7z" fill="currentColor" />
            </svg>
          </button>
        )}
        <button className="player__btn" onClick={stop} aria-label="Stop reading" title="Stop">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" />
          </svg>
        </button>
      </div>
      <div className="player__settings">
        <label>
          <span className="sr-only">Reading speed</span>
          <select value={s.rate} onChange={(e) => setRate(Number(e.target.value))}>
            {RATES.map((r) => (
              <option key={r} value={r}>
                {r}×
              </option>
            ))}
          </select>
        </label>
        {voices.length > 1 && (
          <label className="player__voice">
            <span className="sr-only">Voice</span>
            <select value={selected} onChange={(e) => setVoice(e.target.value || null)}>
              {voices.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {shortVoiceName(v)}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
    </div>
  )
}
