import { techs, topics, type Tech } from '../content'
import { cards, counts, useCardStore } from '../cards'
import { CHALLENGES, useChallengeStore } from '../challenges/store'
import { dayKey, streaks, useActivity, usePlan, useWeak } from '../userdata'
import { PRACTICALS } from '../practical/practical'

// ---------- shared pieces ----------
function CourseCard({ tech, learned }: { tech: Tech; learned: string[] }) {
  const done = tech.topics.filter((t) => learned.includes(t.slug)).length
  const pct = Math.round((done / tech.topics.length) * 100)
  return (
    <a className="course" href={`#/${tech.id}`}>
      <span className="course__band" style={{ background: tech.badge.bg, color: tech.badge.fg }}>
        {tech.label}
      </span>
      <span className="course__body">
        <span className="course__name">{tech.name}</span>
        <span className="course__meta">
          {tech.topics.length} topics · {done === 0 ? 'Start' : done === tech.topics.length ? 'Done ✓' : 'Continue'}
        </span>
        <span className="course__bar" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </span>
        <span className="course__pct">{pct}% done</span>
      </span>
    </a>
  )
}

export function CourseGrid({ learned }: { learned: string[] }) {
  return (
    <div className="course-grid">
      {techs.map((t) => (
        <CourseCard key={t.id} tech={t} learned={learned} />
      ))}
    </div>
  )
}

type Tool = { href: string; title: string; sub: string; icon: string }

function usePracticeTools(): Tool[] {
  const cardStore = useCardStore()
  const ch = useChallengeStore()
  const weak = useWeak()
  const due = counts(cards, cardStore).due
  const solved = CHALLENGES.filter((c) => ch.solved[c.id]).length
  let mockLast = ''
  try {
    const h = JSON.parse(localStorage.getItem('fig-mock-history') ?? '[]')
    if (h[0]) mockLast = `Last score ${Math.round((h[0].score / Math.max(1, h[0].count)) * 100)}%`
  } catch {
    /* ignore */
  }
  let best = 0
  try {
    best = Number(localStorage.getItem('fig-output-best') ?? 0)
  } catch {
    /* ignore */
  }
  return [
    { href: '#/flashcards', title: 'Flashcards', sub: due ? `${due} due today` : 'Spaced repetition', icon: '▤' },
    { href: '#/mock-interview', title: 'Mock interview', sub: mockLast || 'Timed, read aloud', icon: '🎙' },
    { href: '#/challenges', title: 'Coding challenges', sub: `${solved} / ${CHALLENGES.length} solved`, icon: '</>' },
    { href: '#/output-quiz', title: 'Output quiz', sub: best ? `Best ${best}%` : 'Predict what it prints', icon: '?' },
    { href: '#/practical', title: 'Practical views', sub: `${PRACTICALS.length} real features`, icon: '🛠' },
    { href: '#/visual', title: 'Visual explainers', sub: '3 animations', icon: '▶' },
    { href: '#/saved', title: 'Weak spots', sub: weak.length ? `${weak.length} to practise` : 'Questions you mark', icon: '⚑' },
  ]
}

function ToolRow({ tools }: { tools: Tool[] }) {
  return (
    <div className="tool-row">
      {tools.map((t) => (
        <a key={t.href} className="tool-card" href={t.href}>
          <span className="tool-card__icon" aria-hidden="true">
            {t.icon}
          </span>
          <span className="tool-card__title">{t.title}</span>
          <span className="tool-card__sub">{t.sub}</span>
        </a>
      ))}
    </div>
  )
}

// ---------- home dashboard ----------
export function HomeDashboard({ learned, lastTopic }: { learned: string[]; lastTopic: string | null }) {
  const activity = useActivity()
  const cardStore = useCardStore()
  const plan = usePlan()
  const tools = usePracticeTools()
  const s = streaks(activity)
  const due = counts(cards, cardStore).due
  const learnedCount = topics.filter((t) => learned.includes(t.slug)).length
  const last = topics.find((t) => t.slug === lastTopic)
  const resume =
    last && !learned.includes(last.slug)
      ? last
      : (last && topics.slice(topics.indexOf(last) + 1).find((t) => t.tech === last.tech && !learned.includes(t.slug))) ??
        topics.find((t) => t.tech === 'javascript' && !learned.includes(t.slug)) ??
        topics[0]
  const resumeTech = techs.find((t) => t.id === resume.tech)!
  const daysLeft = plan ? Math.round((new Date(plan.examDate + 'T12:00:00').getTime() - new Date(dayKey() + 'T12:00:00').getTime()) / 86_400_000) : null
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="hub">
      <section className="hero">
        <div className="hero__main">
          <p className="hero__greet">{greeting} 👋</p>
          <h1 className="hero__title">{last && resume.slug === last.slug ? `Pick up ${resume.title}` : `Next: ${resume.title}`}</h1>
          <p className="hero__meta">
            {resumeTech.name} · Topic {resume.number} of {resumeTech.topics.length} · {resume.minutes} min read
          </p>
          <a className="hero__cta" href={`#/${resume.slug}`}>
            Continue learning →
          </a>
        </div>
        <div className="hero__stats">
          <a className="hero__stat" href="#/me">
            <b>🔥 {s.current}</b>
            <span>day streak</span>
          </a>
          <a className="hero__stat" href="#/me">
            <b>{learnedCount}</b>
            <span>of {topics.length} topics learned</span>
          </a>
          <a className="hero__stat" href="#/flashcards">
            <b>{due}</b>
            <span>flashcards due</span>
          </a>
          <a className="hero__stat" href="#/me">
            <b>{daysLeft !== null ? Math.max(0, daysLeft) : '—'}</b>
            <span>{daysLeft !== null ? 'days to interview' : 'set a study plan'}</span>
          </a>
        </div>
      </section>

      <section className="hub__section">
        <div className="hub__head">
          <h2>Practise</h2>
          <a href="#/practice">See all</a>
        </div>
        <ToolRow tools={tools} />
      </section>

      <section className="hub__section">
        <div className="hub__head">
          <h2>Courses</h2>
          <a href="#/learn">See all</a>
        </div>
        <CourseGrid learned={learned} />
      </section>
      <BookBanner />
    </div>
  )
}

function BookBanner() {
  return (
    <a className="book-banner" href={BOOK_URL} target="_blank" rel="noopener noreferrer">
      <span className="book-banner__cover" aria-hidden="true">
        <b>Frontend</b>
        <b>Interview</b>
        <b>Guide</b>
      </span>
      <span className="book-banner__text">
        <b>Get the PDF book</b>
        <small>All of this guide as a 711-page book to read offline: 138 chapters with code and interview answers. Free 32-page sample available.</small>
      </span>
      <span className="book-banner__cta">Get it</span>
    </a>
  )
}

export const BOOK_URL = 'https://ramulix.gumroad.com/l/frontend-interview-guide'

// ---------- learn / practise / editors ----------
export function LearnPage({ learned }: { learned: string[] }) {
  return (
    <div className="hub">
      <header className="hub__page-head">
        <h1>Learn</h1>
        <p>{techs.length} courses and {topics.length} topics, from HTML to React, DSA and SQL. Pick a course to see its topics.</p>
      </header>
      <a className="pv-banner" href="#/practical">
        <span className="pv-banner__icon" aria-hidden="true">🛠</span>
        <span>
          <b>Practical views</b>
          <small>{PRACTICALS.length} concepts explained as real features: the flow, the code, the mistakes and the interview answer.</small>
        </span>
        <span aria-hidden="true">→</span>
      </a>
      <CourseGrid learned={learned} />
      <BookBanner />
    </div>
  )
}

export function PracticePage() {
  const tools = usePracticeTools()
  return (
    <div className="hub">
      <header className="hub__page-head">
        <h1>Practise</h1>
        <p>Test yourself the way interviews do: recall, speak, code and predict.</p>
      </header>
      <ToolRow tools={tools} />
    </div>
  )
}

export function EditorsPage() {
  const editors: Tool[] = [
    { href: '#/playground', title: 'JavaScript editor', sub: 'Run code with a console', icon: '{ }' },
    { href: '#/react-editor', title: 'React editor', sub: 'Components with live preview', icon: '⚛' },
    { href: '#/html-editor', title: 'HTML editor', sub: 'HTML, CSS and JS like CodePen', icon: '<h>' },
  ]
  return (
    <div className="hub">
      <header className="hub__page-head">
        <h1>Editors</h1>
        <p>Write and run code right here, even offline. Code blocks in the topics open in these editors with "Try it".</p>
      </header>
      <ToolRow tools={editors} />
    </div>
  )
}
