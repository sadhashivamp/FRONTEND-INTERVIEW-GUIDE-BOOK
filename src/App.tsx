import { useEffect, useMemo, useRef, useState } from 'react'
import { techById, techs, topics, type Tech, type TechId, type Topic } from './content'
import { lazy, Suspense } from 'react'
import { useHashRoute, usePersistent, useProgress, useTheme } from './store'

const Playground = lazy(() => import('./playground/Playground'))
const ReactPlayground = lazy(() => import('./playground/ReactPlayground'))
const HtmlPlayground = lazy(() => import('./playground/HtmlPlayground'))
import { Flashcards } from './components/Flashcards'
import { InstallButton, UpdateToast } from './components/Pwa'
import { EditorsPage, HomeDashboard, LearnPage, PracticePage } from './components/Hub'
import { PracticalList, PracticalPage } from './practical/PracticalPage'
import { MockInterview } from './components/MockInterview'
import { MePage } from './components/MePage'
import { SavedPage } from './components/SavedPage'
import { OutputQuiz } from './components/OutputQuiz'
const ExplainersPage = lazy(() => import('./explainers/ExplainersPage'))
import { ChallengeList } from './components/ChallengeList'
import { challengeById } from './challenges/store'
const ChallengePage = lazy(() => import('./challenges/ChallengePage'))
import { cardsFor, counts, useCardStore } from './cards'

function CardsDueDot() {
  const store = useCardStore()
  const due = counts(cardsFor({}), store).due
  return due > 0 ? <span className="rail__dot">{due > 99 ? '99+' : due}</span> : null
}


import { TopicPage } from './components/TopicPage'

function topicSize(t: Topic) {
  const concepts = t.sections.filter((s) => s.kind === 'concept').length
  if (concepts > 0) return `${concepts} concepts`
  const quiz = t.sections.filter((s) => s.kind === 'quiz').length
  const qa = t.sections.reduce((n, s) => n + (s.questions?.length ?? 0), 0)
  return `${quiz || qa} questions`
}


function countPhrase(items: [number, string][]) {
  const parts = items.filter(([n]) => n > 0).map(([n, label]) => `${n} ${label}`)
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0]
}

function Check({ done }: { done: boolean }) {
  return (
    <span className={`check ${done ? 'check--done' : ''}`} aria-hidden="true">
      {done && (
        <svg viewBox="0 0 12 12" width="10" height="10">
          <path d="M2.5 6.2 5 8.6l4.6-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  )
}

function Sidebar({
  tech,
  current,
  learned,
  playground,
  open,
  onClose,
  onSearch,
}: {
  tech: Tech
  current?: string
  learned: string[]
  playground: 'js' | 'react' | 'html' | 'cards' | 'mock' | 'challenges' | 'me' | 'saved' | 'quiz' | 'visual' | null
  open: boolean
  onClose: () => void
  onSearch: () => void
}) {
  const done = tech.topics.filter((t) => learned.includes(t.slug)).length
  const pct = Math.round((done / tech.topics.length) * 100)
  return (
    <>
      <div className={`scrim ${open ? 'scrim--show' : ''}`} onClick={onClose} />
      <div className={`navwrap ${open ? 'navwrap--open' : ''}`}>
        <nav className="sidebar" aria-label={`${tech.name} topics`}>
          <a href={`#/${tech.id}`} className="sidebar__title" onClick={onClose}>
            {tech.name}
          </a>

          <div className="progress" aria-label={`${done} of ${tech.topics.length} ${tech.name} topics learned`}>
            <div className="progress__bar">
              <span style={{ width: `${pct}%` }} />
            </div>
            <p>
              {done} of {tech.topics.length} topics learned
            </p>
          </div>

          <button className="search-trigger" onClick={onSearch}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <circle cx="7" cy="7" r="4.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="m10.6 10.6 3.4 3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span>Search all techs</span>
            <kbd>/</kbd>
          </button>

          <div className="toc-list">
            {tech.partNames.map((part) => (
              <div key={part} className="part">
                <p className="part__name">{part}</p>
                <ol>
                  {tech.topics
                    .filter((t) => t.part === part)
                    .map((t) => (
                      <li key={t.slug}>
                        <a
                          href={`#/${t.slug}`}
                          className={`navlink ${current === t.slug ? 'navlink--active' : ''}`}
                          aria-current={current === t.slug ? 'page' : undefined}
                          onClick={onClose}
                        >
                          <span className="navlink__num">{t.number}</span>
                          <span className="navlink__title">{t.title}</span>
                          <Check done={learned.includes(t.slug)} />
                        </a>
                      </li>
                    ))}
                </ol>
              </div>
            ))}
          </div>
        </nav>
      </div>
    </>
  )
}

function HomeCardsButton({ tech }: { tech: Tech }) {
  const store = useCardStore()
  const c = counts(cardsFor({ techs: [tech.id] }), store)
  return (
    <a className="btn btn--ghost btn--lg" href="#/flashcards">
      {c.due > 0 ? `Revise ${c.due} due flashcards` : 'Flashcards'}
    </a>
  )
}

function Home({ tech, learned, lastTopic }: { tech: Tech; learned: string[]; lastTopic: string | null }) {
  const list = tech.topics
  const resume =
    list.find((t) => t.slug === lastTopic && !learned.includes(t.slug)) ??
    list.find((t) => !learned.includes(t.slug))
  const started = list.some((t) => learned.includes(t.slug) || t.slug === lastTopic)
  const topQuestions = [...list].reverse().find((t) => /interview questions/i.test(t.title))
  const others = techs.filter((t) => t.id !== tech.id)
  return (
    <div className="home">
      <header className="home__head">
        <h1>{tech.name}, one topic at a time.</h1>
        <p className="home__lede">
          {countPhrase([
            [list.length, 'topics'],
            [tech.conceptCount, tech.id === 'senior' ? 'scenarios' : 'concepts'],
            [tech.quizCount, 'try-it-yourself problems'],
            [tech.questionCount, 'interview questions'],
          ])}
          . Read a topic, try the practice tasks, then mark it as learned.
        </p>
        <div className="home__actions">
          {resume ? (
            <a className="btn btn--primary btn--lg" href={`#/${resume.slug}`}>
              {started ? `Continue with ${resume.title}` : `Start with ${resume.title}`}
            </a>
          ) : (
            <p className="home__done">You've learned every topic. Pick any one below to revise.</p>
          )}
          <HomeCardsButton tech={tech} />
          {topQuestions && (
            <a className="btn btn--ghost btn--lg" href={`#/${topQuestions.slug}`}>
              Practice top interview questions
            </a>
          )}
        </div>
      </header>

      <div className="home__parts">
        {tech.partNames.map((part) => {
          const partTopics = list.filter((t) => t.part === part)
          const done = partTopics.filter((t) => learned.includes(t.slug)).length
          return (
            <section key={part} className="home-part">
              <div className="home-part__head">
                <h2>{part}</h2>
                <span>
                  {done}/{partTopics.length} learned
                </span>
              </div>
              <ol>
                {partTopics.map((t) => (
                  <li key={t.slug}>
                    <a href={`#/${t.slug}`} className="row">
                      <span className="row__num">{t.number}</span>
                      <span className="row__body">
                        <span className="row__title">{t.title}</span>
                        <span className="row__meta">
                          {topicSize(t)}, {t.minutes} min
                        </span>
                      </span>
                      <Check done={learned.includes(t.slug)} />
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )
        })}
      </div>

      <p className="home__next">
        Also in this guide:{' '}
        {others.map((t, i) => (
          <span key={t.id}>
            <a href={`#/${t.id}`}>{t.name}</a>
            {i < others.length - 1 ? ', ' : ''}
          </span>
        ))}
        .
      </p>
    </div>
  )
}

interface Hit {
  topic: Topic
  sectionId?: string
  title: string
  snippet: string
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => input.current?.focus(), [])

  const hits = useMemo<Hit[]>(() => {
    const term = q.trim().toLowerCase()
    if (!term) return []
    const out: Hit[] = []
    for (const t of topics) {
      if (t.title.toLowerCase().includes(term)) out.push({ topic: t, title: t.title, snippet: t.intro[0] ?? '' })
      for (const s of t.sections) {
        const def = s.blocks.find((b) => b.type === 'definition')
        const defText = def && def.type === 'definition' ? def.text : ''
        if (s.title.toLowerCase().includes(term) || defText.toLowerCase().includes(term))
          out.push({ topic: t, sectionId: s.id, title: s.title, snippet: defText })
      }
    }
    return out.slice(0, 30)
  }, [q])

  const go = (h: Hit) => {
    location.hash = `#/${h.topic.slug}${h.sectionId ? '/' + h.sectionId : ''}`
    onClose()
  }

  return (
    <div className="dialog-scrim" onMouseDown={onClose}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label="Search concepts" onMouseDown={(e) => e.stopPropagation()}>
        <input
          ref={input}
          className="dialog__input"
          placeholder="Search a concept, e.g. closure, generics, useEffect"
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setActive(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActive((a) => Math.min(a + 1, hits.length - 1))
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActive((a) => Math.max(a - 1, 0))
            }
            if (e.key === 'Enter' && hits[active]) go(hits[active])
          }}
        />
        <ul className="dialog__results">
          {q.trim() && hits.length === 0 && (
            <li className="dialog__empty">No concept matches "{q}". Try a shorter word, like "promise" or "scope".</li>
          )}
          {hits.map((h, i) => (
            <li key={`${h.topic.slug}-${h.sectionId ?? 'top'}`}>
              <button className={`hit ${i === active ? 'hit--active' : ''}`} onMouseEnter={() => setActive(i)} onClick={() => go(h)}>
                <span className="hit__title">{h.title}</span>
                <span className="hit__topic">
                  {techById(h.topic.tech).name}
                  {h.sectionId ? ` › ${h.topic.title}` : ''}
                </span>
                {h.snippet && <span className="hit__snippet">{h.snippet}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

type Section = 'home' | 'learn' | 'practice' | 'editors' | 'saved' | 'me'

const NAV: { id: Section; label: string; href: string; icon: string }[] = [
  { id: 'home', label: 'Home', href: '#/', icon: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z' },
  { id: 'learn', label: 'Learn', href: '#/learn', icon: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5' },
  { id: 'practice', label: 'Practise', href: '#/practice', icon: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9' },
  { id: 'editors', label: 'Editors', href: '#/editors', icon: 'M8 7l-5 5 5 5M16 7l5 5-5 5' },
  { id: 'saved', label: 'Saved', href: '#/saved', icon: 'M6 3h12v18l-6-4-6 4z' },
]

function NavIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

function TopNav({
  active,
  showMenu,
  onMenu,
  onSearch,
  theme,
  onToggleTheme,
}: {
  active: Section | null
  showMenu: boolean
  onMenu: () => void
  onSearch: () => void
  theme: string
  onToggleTheme: () => void
}) {
  return (
    <header className="topnav">
      {showMenu && (
        <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open topics">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
      <a href="#/" className="topnav__logo" aria-label="PSS Frontend Interview Guide, home">
        <span className="logo-p" aria-hidden="true">&lt;</span>
        <span className="logo-c" aria-hidden="true">PSS</span>
        <span className="logo-a" aria-hidden="true">
          {' '}app
        </span>
        <span className="logo-p" aria-hidden="true">={'{'}</span>
        <span className="logo-v" aria-hidden="true">FIG</span>
        <span className="logo-p" aria-hidden="true">{'}'}/&gt;</span>
      </a>
      <nav className="topnav__links" aria-label="Main">
        {NAV.map((n) => (
          <a key={n.id} href={n.href} className={`topnav__link ${active === n.id ? 'topnav__link--on' : ''}`} aria-current={active === n.id ? 'page' : undefined}>
            {n.label}
            {n.id === 'practice' && <CardsDueDot />}
          </a>
        ))}
      </nav>
      <button className="topnav__search" onClick={onSearch} aria-label="Search all topics">
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
          <circle cx="7" cy="7" r="4.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="m10.6 10.6 3.4 3.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span>Search</span>
        <kbd>/</kbd>
      </button>
      <InstallButton />
      <button className="icon-btn" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
        {theme === 'dark' ? (
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <path d="M13.5 9.6A5.7 5.7 0 0 1 6.4 2.5a5.7 5.7 0 1 0 7.1 7.1Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <a href="#/me" className={`topnav__me ${active === 'me' ? 'topnav__me--on' : ''}`} aria-label="Your progress" title="Your progress">
        <NavIcon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />
      </a>
    </header>
  )
}

function BottomNav({ active }: { active: Section | null }) {
  const items = [...NAV.filter((n) => n.id !== 'editors'), { id: 'me' as Section, label: 'Me', href: '#/me', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0' }]
  return (
    <nav className="bottomnav" aria-label="Main">
      {items.map((n) => (
        <a key={n.id} href={n.href} className={`bottomnav__item ${active === n.id ? 'bottomnav__item--on' : ''}`} aria-current={active === n.id ? 'page' : undefined}>
          <NavIcon d={n.icon} />
          <span>{n.label}</span>
        </a>
      ))}
    </nav>
  )
}

export default function App() {
  const route = useHashRoute()
  const [rawSlug, sectionId] = route.split('/')
  // topics that were renamed keep their old links working
  const RENAMED: Record<string, string> = { 'react-machine-coding-round': 'machine-coding-classic-problems' }
  const slug = RENAMED[rawSlug] ?? rawSlug
  const playgroundKind = slug === 'playground' ? 'js' : slug === 'react-editor' ? 'react' : slug === 'html-editor' ? 'html' : null
  const isPlayground = playgroundKind !== null
  const editorName =
    playgroundKind === 'react' ? 'React Editor' : playgroundKind === 'html' ? 'HTML Editor' : 'JavaScript Editor'
  const isCards = slug === 'flashcards'
  const isMock = slug === 'mock-interview'
  const isChallenges = slug === 'challenges'
  const isMe = slug === 'me'
  const isSaved = slug === 'saved'
  const isQuiz = slug === 'output-quiz'
  const isVisual = slug === 'visual'
  const isHome = slug === '' || slug === undefined
  const isLearn = slug === 'learn'
  const isPractice = slug === 'practice'
  const isEditors = slug === 'editors'
  const isPractical = slug === 'practical'
  const toolKind = isMe ? 'me' : isSaved ? 'saved' : isQuiz ? 'quiz' : isVisual ? 'visual' : null
  const toolTitle = isMe ? 'Your progress' : isSaved ? 'Saved' : isQuiz ? "What's the output?" : isVisual ? 'Visual explainers' : ''
  const challenge = isChallenges && sectionId ? challengeById.get(sectionId) : undefined
  const cardsTopic = isCards && sectionId ? topics.find((t) => t.slug === sectionId) : undefined
  const topic = isCards ? undefined : topics.find((t) => t.slug === slug)
  const routeTech = techs.find((t) => t.id === slug)?.id
  const [savedTech, setSavedTech] = usePersistent<TechId>('fig-tech', 'javascript')
  const techId: TechId = topic?.tech ?? cardsTopic?.tech ?? routeTech ?? (techs.some((t) => t.id === savedTech) ? savedTech : 'javascript')
  const tech = techById(techId)
  const topicIndex = topic ? tech.topics.indexOf(topic) : -1
  const { learned, toggleLearned, tasks, toggleTask, lastTopic, setLastTopic } = useProgress()

  useEffect(() => {
    setSavedTech(techId)
  }, [techId, setSavedTech])
  const [theme, toggleTheme] = useTheme()
  const [navOpen, setNavOpen] = useState(false)
  const hasSidebar = !!topic || !!routeTech
  const isHub = isHome || isLearn || isPractice || isEditors
  const section: Section | null = isHome
    ? 'home'
    : isLearn || isPractical || topic || routeTech || (isCards && cardsTopic)
      ? 'learn'
      : isPractice || isCards || isMock || isChallenges || isQuiz || isVisual
        ? 'practice'
        : isEditors || isPlayground
          ? 'editors'
          : isSaved
            ? 'saved'
            : isMe
              ? 'me'
              : null
  useEffect(() => setNavOpen(false), [route])
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    if (topic) setLastTopic(topic.slug)
    document.title = isPractical
      ? 'Practical views | Frontend Interview Guide'
      : isHub
      ? isLearn ? 'Learn | Frontend Interview Guide' : isPractice ? 'Practise | Frontend Interview Guide' : isEditors ? 'Editors | Frontend Interview Guide' : 'Frontend Interview Guide'
      : toolKind
      ? `${toolTitle} | Frontend Interview Guide`
      : isChallenges
      ? `${challenge ? challenge.title + ' challenge' : 'Coding challenges'} | Frontend Interview Guide`
      : isMock
      ? 'Mock interview | Frontend Interview Guide'
      : isCards
      ? `${cardsTopic ? cardsTopic.title + ' flashcards' : 'Flashcards'} | Frontend Interview Guide`
      : isPlayground
      ? `${editorName} | Frontend Interview Guide`
      : topic
        ? `${topic.title} | Frontend Interview Guide`
        : 'Frontend Interview Guide'
  }, [topic, setLastTopic, isPlayground, editorName, isCards, cardsTopic, isMock, isChallenges, challenge, toolKind, toolTitle, isHub, isLearn, isPractice, isEditors, isPractical])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest('input, textarea')
      if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className={`app ${hasSidebar ? 'app--side' : ''}`}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <TopNav
        active={section}
        showMenu={hasSidebar}
        onMenu={() => setNavOpen(true)}
        onSearch={() => setSearchOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <div className="shell">
        {hasSidebar && (
          <Sidebar
            tech={tech}
            current={topic?.slug}
            learned={learned}
            playground={null}
            open={navOpen}
            onClose={() => setNavOpen(false)}
            onSearch={() => {
              setNavOpen(false)
              setSearchOpen(true)
            }}
          />
        )}
        <div className="main-col">
          {!isHub && (
            <div className="subbar">
          <nav className="crumbs" aria-label="Breadcrumb">
            {isPractical ? (
              <>
                <a href="#/practical" className="crumbs__tech">
                  Practical views
                </a>
              </>
            ) : toolKind ? (
              <span className="crumbs__current" aria-current="page">
                {toolTitle}
              </span>
            ) : isChallenges ? (
              challenge ? (
                <>
                  <a href="#/challenges" className="crumbs__tech">
                    Challenges
                  </a>
                  <span className="crumbs__sep" aria-hidden="true">
                    /
                  </span>
                  <span className="crumbs__current" aria-current="page">
                    {challenge.title}
                  </span>
                </>
              ) : (
                <span className="crumbs__current" aria-current="page">
                  Coding challenges
                </span>
              )
            ) : isMock ? (
              <span className="crumbs__current" aria-current="page">
                Mock interview
              </span>
            ) : isCards ? (
              cardsTopic ? (
                <>
                  <a href="#/flashcards" className="crumbs__tech">
                    Flashcards
                  </a>
                  <span className="crumbs__sep" aria-hidden="true">
                    /
                  </span>
                  <span className="crumbs__current" aria-current="page">
                    {cardsTopic.title}
                  </span>
                </>
              ) : (
                <span className="crumbs__current" aria-current="page">
                  Flashcards
                </span>
              )
            ) : isPlayground ? (
              <span className="crumbs__current" aria-current="page">
                {editorName}
              </span>
            ) : (
              <a href={`#/${tech.id}`} className="crumbs__tech">
                {tech.name}
              </a>
            )}
            {topic && (
              <>
                <span className="crumbs__sep crumbs__part" aria-hidden="true">
                  /
                </span>
                <span className="crumbs__part">{topic.part}</span>
                <span className="crumbs__sep" aria-hidden="true">
                  /
                </span>
                <span className="crumbs__current" aria-current="page">
                  {topic.title}
                </span>
              </>
            )}
          </nav>
            </div>
          )}
        <main id="main" className={isPlayground || challenge ? 'main--wide' : isHub ? 'main--hub' : undefined}>
          {isPlayground ? (
            <Suspense fallback={<p className="para">Loading editor…</p>}>
              {playgroundKind === 'react' ? (
                <ReactPlayground />
              ) : playgroundKind === 'html' ? (
                <HtmlPlayground />
              ) : (
                <Playground />
              )}
            </Suspense>
          ) : isMe ? (
            <MePage learned={learned} />
          ) : isSaved ? (
            <SavedPage tab={sectionId} />
          ) : isQuiz ? (
            <OutputQuiz />
          ) : isVisual ? (
            <Suspense fallback={<p className="para">Loading…</p>}>
              <ExplainersPage id={sectionId} />
            </Suspense>
          ) : isChallenges ? (
            challenge ? (
              <Suspense fallback={<p className="para">Loading editor…</p>}>
                <ChallengePage challenge={challenge} />
              </Suspense>
            ) : (
              <ChallengeList />
            )
          ) : isMock ? (
            <MockInterview />
          ) : isCards ? (
            <Flashcards topicSlug={sectionId === 'weak' ? 'weak' : cardsTopic?.slug} />
          ) : topic ? (
            <TopicPage
              topic={topic}
              total={tech.topics.length}
              prev={tech.topics[topicIndex - 1]}
              next={tech.topics[topicIndex + 1]}
              sectionId={sectionId}
              learned={learned.includes(topic.slug)}
              onToggleLearned={() => toggleLearned(topic.slug)}
              tasks={tasks}
              onToggleTask={toggleTask}
            />
          ) : isPractical ? (
            sectionId ? <PracticalPage id={sectionId} /> : <PracticalList />
          ) : isLearn ? (
            <LearnPage learned={learned} />
          ) : isPractice ? (
            <PracticePage />
          ) : isEditors ? (
            <EditorsPage />
          ) : routeTech ? (
            <Home tech={tech} learned={learned} lastTopic={lastTopic} />
          ) : (
            <HomeDashboard learned={learned} lastTopic={lastTopic} />
          )}
        </main>
        </div>
      </div>
      <BottomNav active={section} />
      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
      <UpdateToast />
    </div>
  )
}
