# Frontend Interview Guide

JavaScript interview notes, one topic at a time. The content comes from my Notion **FRONTEND-INTERVIEW-GUIDE** notebook: 39 topics, from how JS runs through closures, `this`, the event loop, promises, the DOM, events, browser APIs, networking and security, plus interview practice: debounce, polyfills, coding questions, tricky output questions and the top interview questions with answers.

**Live:** https://sadhashivamp.github.io/FRONTEND-INTERVIEW-GUIDE-BOOK/

## Features

- 39 topics in study order, grouped into Foundations, Functions & scope, Working with data, Async JavaScript, Browser & DOM, and Interview practice
- Highlighted definitions, syntax-highlighted code with a copy button, and comparison tables
- Interview questions with show/hide answers, and practice tasks you can tick off
- Mark topics as learned and track your progress (saved in your browser)
- Search every concept (press `/` or `Ctrl+K`)
- Light and dark mode, works on mobile

## Editing content

Each topic is a markdown file in `src/content/` (`01-intro.md` … `39-top-interview-questions.md`):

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
