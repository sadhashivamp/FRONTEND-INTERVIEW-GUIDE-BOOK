import { useState } from 'react'
import { techById, topics } from '../content'
import { cardById } from '../cards'
import { saveNote, toggleBookmark, toggleWeak, useBookmarks, useNotes, useWeak } from '../userdata'

type Tab = 'weak' | 'bookmarks' | 'notes'

const topicBySlug = new Map(topics.map((t) => [t.slug, t]))
const sectionTitle = (key: string) => {
  const [slug, id] = key.split('#')
  const t = topicBySlug.get(slug)
  const s = t?.sections.find((x) => x.id === id)
  return { topic: t, section: s, href: `#/${slug}/${id}` }
}

function WeakSpots() {
  const weak = useWeak()
  const [open, setOpen] = useState<string[]>([])
  const items = weak.map((id) => cardById.get(id)).filter(Boolean) as NonNullable<ReturnType<typeof cardById.get>>[]

  if (!items.length)
    return (
      <div className="saved-empty">
        <p>
          <strong>No weak spots yet.</strong> On any interview question, press <em>⚐ I don't know yet</em> to add it here. Questions you miss in a mock
          interview can be added too.
        </p>
      </div>
    )

  return (
    <>
      <div className="saved-bar">
        <a className="btn btn--primary" href="#/flashcards/weak">
          Practise all {items.length} as flashcards
        </a>
      </div>
      <ol className="saved-list">
        {items.map((c) => {
          const tech = techById(c.tech)
          const shown = open.includes(c.id)
          return (
            <li key={c.id} className="saved-item">
              <div className="saved-item__meta">
                <span className="fc-tag" style={{ background: tech.badge.bg, color: tech.badge.fg }}>
                  {tech.label}
                </span>
                <a href={`#/${c.topic}/${c.section}`}>{c.topicTitle}</a>
              </div>
              <p className="saved-item__q">{c.front}</p>
              {shown && <p className="saved-item__a">{c.back}</p>}
              <div className="saved-item__actions">
                <button className="question__toggle" aria-expanded={shown} onClick={() => setOpen(shown ? open.filter((x) => x !== c.id) : [...open, c.id])}>
                  {shown ? 'Hide answer' : 'Show answer'}
                </button>
                <button className="weak-btn" onClick={() => toggleWeak(c.id, false)}>
                  ✓ I know it now
                </button>
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}

function Bookmarks() {
  const bookmarks = useBookmarks()
  const notes = useNotes()
  const items = bookmarks.map((k) => ({ key: k, ...sectionTitle(k) })).filter((x) => x.topic)
  if (!items.length)
    return (
      <div className="saved-empty">
        <p>
          <strong>No bookmarks yet.</strong> Press the bookmark icon next to any section heading to save it here.
        </p>
      </div>
    )
  return (
    <ol className="saved-list">
      {items.map((b) => {
        const tech = techById(b.topic!.tech)
        return (
          <li key={b.key} className="saved-item">
            <div className="saved-item__meta">
              <span className="fc-tag" style={{ background: tech.badge.bg, color: tech.badge.fg }}>
                {tech.label}
              </span>
              <span>{b.topic!.title}</span>
            </div>
            <a className="saved-item__q saved-item__link" href={b.href}>
              {b.section?.title ?? b.topic!.title}
            </a>
            {notes[b.key] && <p className="saved-item__a">📝 {notes[b.key].text}</p>}
            <div className="saved-item__actions">
              <button className="weak-btn" onClick={() => toggleBookmark(b.key)}>
                Remove bookmark
              </button>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

function Notes() {
  const notes = useNotes()
  const items = Object.entries(notes)
    .map(([k, n]) => ({ key: k, ...n, ...sectionTitle(k) }))
    .filter((x) => x.topic)
    .sort((a, b) => b.updated - a.updated)
  if (!items.length)
    return (
      <div className="saved-empty">
        <p>
          <strong>No notes yet.</strong> Press the pencil icon next to any section heading to write your own note, such as an example from your project
          or a question you were asked.
        </p>
      </div>
    )
  return (
    <ol className="saved-list">
      {items.map((n) => (
        <li key={n.key} className="saved-item">
          <div className="saved-item__meta">
            <span>{n.topic!.title}</span>
            <span className="saved-item__date">{new Date(n.updated).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</span>
          </div>
          <a className="saved-item__q saved-item__link" href={n.href}>
            {n.section?.title ?? n.topic!.title}
          </a>
          <p className="saved-item__a saved-item__note">{n.text}</p>
          <div className="saved-item__actions">
            <button
              className="weak-btn"
              onClick={() => {
                if (confirm('Delete this note?')) saveNote(n.key, '')
              }}
            >
              Delete note
            </button>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function SavedPage({ tab = 'weak' }: { tab?: string }) {
  const weak = useWeak()
  const bookmarks = useBookmarks()
  const notes = useNotes()
  const current: Tab = tab === 'bookmarks' || tab === 'notes' ? tab : 'weak'
  const tabs: { id: Tab; label: string; href: string; n: number }[] = [
    { id: 'weak', label: 'Weak spots', href: '#/saved', n: weak.length },
    { id: 'bookmarks', label: 'Bookmarks', href: '#/saved/bookmarks', n: bookmarks.length },
    { id: 'notes', label: 'Notes', href: '#/saved/notes', n: Object.keys(notes).length },
  ]
  return (
    <div className="fc saved">
      <header className="fc__head">
        <p className="fc__eyebrow">Saved by you</p>
        <h1>Weak spots, bookmarks and notes</h1>
      </header>
      <nav className="ch-segs saved-tabs" aria-label="Saved items">
        {tabs.map((t) => (
          <a key={t.id} href={t.href} className={`ch-seg ${current === t.id ? 'ch-seg--on' : ''}`} aria-current={current === t.id ? 'page' : undefined}>
            {t.label} ({t.n})
          </a>
        ))}
      </nav>
      {current === 'weak' ? <WeakSpots /> : current === 'bookmarks' ? <Bookmarks /> : <Notes />}
    </div>
  )
}
