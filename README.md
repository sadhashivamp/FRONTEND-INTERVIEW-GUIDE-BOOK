# Frontend Interview Guide

Interview notes, one topic at a time, built from my Notion **FRONTEND-INTERVIEW-GUIDE** notebook. 15 techs and 204 topics: HTML, CSS, JavaScript, TypeScript, React, Redux Toolkit, Next.js, Unit Testing (Jest + React Testing Library), Git, DSA, Python, NumPy, Pandas, SQL, and scenario questions (senior, everyday dev, security, system design, behavioral). Code examples in DSA, Python, NumPy, Pandas and SQL were run, and the outputs shown are the real results.

**Live:** https://sadhashivamp.github.io/FRONTEND-INTERVIEW-GUIDE-BOOK/

## Features

- 39 topics in study order, grouped into Foundations, Functions & scope, Working with data, Async JavaScript, Browser & DOM, and Interview practice
- Highlighted definitions, syntax-highlighted code with a copy button, and comparison tables
- Interview questions with show/hide answers, and practice tasks you can tick off
- **JavaScript Editor:** run JavaScript in the browser with console output (runs in a Web Worker, stops endless code after 6 seconds)
- **React Editor:** write React components with `App.jsx` and `styles.css` tabs and see a live preview and console (JSX compiled in the browser with Sucrase; React 18 bundled, so it works offline; endless loops stop after 2 seconds)
- **HTML Editor:** `index.html`, `styles.css` and `script.js` tabs with a live page preview and console, like CodePen (9 examples: flexbox, grid, centering, forms, DOM, events, fetch, animation)
- "Try it" buttons on JavaScript, React and HTML code examples open them in the matching editor
- **Flashcards with spaced repetition:** about 2,300 cards made from every definition and interview question. Rate each card Again, Hard, Good or Easy and it comes back just before you'd forget it (like Anki). Pick techs, set new cards per day, or practise one topic's cards
- **Home dashboard:** top navigation (Home, Learn, Practise, Editors, Saved), a "continue learning" banner with your stats, practice tools and course cards; bottom tabs on phones
- **Progress dashboard (Me):** daily streak, study calendar, progress by tech, and a study plan that spreads topics until your interview date
- **Backup and restore:** download your progress as a file and restore it on another device
- **Saved:** weak spots ("I don't know yet" on any question, practise them as flashcards), bookmarks and your own notes on any section
- **Quick revision mode:** one switch on topic pages shows only definitions, must-know points and interview answers
- **"What's the output?" quiz:** every output question from the guide in one scored quiz
- **Visual explainers:** animated, step-by-step event loop, React render cycle, and a live debounce vs throttle demo
- **Installable app (PWA):** add it to your phone or laptop home screen with its own icon; everything is cached so it works offline, and it shows a message when a new version is ready
- **Coding challenges:** 49 problems (25 frontend JavaScript like debounce, Promise.all and polyfills, 24 DSA) with a code editor, example tests, hidden edge-case tests on Submit, hints, model solutions and complexity
- **Mock interview:** random questions from the techs you pick, read aloud with a timer. Answer out loud (Chrome, Edge and Safari can write down what you say), compare with the model answer, rate yourself, and send weak answers to your flashcards
- **Read aloud:** a speaker button on every section and "Listen to this topic" for the whole page, with a player (pause, next or previous section, speed, voice). Uses the browser's free built-in speech, so it works offline
- Mark topics as learned and track your progress (saved in your browser)
- Search every concept (press `/` or `Ctrl+K`)
- Light and dark mode, works on mobile

## Editing content

Each tech has a folder in `src/content/` (`html/`, `css/`, `js/`, `ts/`, `react/`, `redux/`, `next/`, `testing/`, `git/`, `dsa/`, `python/`, `numpy/`, `pandas/`, `sql/`, `senior/`), and each topic is a markdown file in it, e.g. `js/13-closures.md` or `ts/06-generics.md`. New techs are registered in `TECH_DEFS` in `src/content.ts`. Topic format:

```md
## Topic title
Intro paragraph.
---
### 🔹 Concept name ⭐ 🆕      ← ⭐ = "Must know", 🆕 = "ES6+"
> Definition (shown highlighted)
```js
code
```
### ⚖️ A vs B                  ← comparison table
| A | B |
| ... | ... |
### 🎯 Interview Questions
- Question → optional answer
### ✍️ Practice Task
- Task
```

## Run locally

```bash
npm install
npm run dev
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

Built with React, TypeScript and Vite.

## Practical views

`#/practical` explains concepts as real features (a product feed, a search box, a signup form). Each view has: where you see it, an interactive flow you can play step by step, the build in small steps, runnable code, common mistakes and an interview answer. Views live in `src/content-practical/*.md`; a `flow` code fence describes the diagram (`Title | sub :: note`, `!warn`/`!ok`/`!bad`/`!info` for tone, `?Question` for a decision, `YES: a || NO: b` for a branch).
