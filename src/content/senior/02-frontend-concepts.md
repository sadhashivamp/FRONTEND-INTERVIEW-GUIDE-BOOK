## Senior Frontend Concepts
Classic concepts asked at senior level, with the extra depth interviewers expect in 2026: performance, accessibility and modern CSS.
---
### 🔹 8. Grow a Button on Hover ⭐
> What they check: smooth animation without layout shift, plus performance knowledge.
- Use transform: scale(), not width/height/padding. Transform runs on the GPU compositor, doesn't trigger layout (reflow) and doesn't push nearby elements.
```css
.btn {
  transition: transform 200ms ease, box-shadow 200ms ease;
}
.btn:hover,
.btn:focus-visible {          /* keyboard users too */
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, .2);
}
@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
}
@media (hover: none) {        /* touch devices have no hover */
  .btn:hover { transform: none; }
}
```
- Bonus points → will-change: transform only if needed, :active { transform: scale(.97) } for press feedback; in Tailwind: transition-transform hover:scale-105 motion-reduce:transition-none
💬 Say it like this: "I'd animate transform: scale with a transition, because it's GPU-composited and causes no layout shift. I'd add the same style on focus-visible for keyboard users and respect prefers-reduced-motion."
---
### 🔹 9. AI Workflow for a Frontend Engineer
> What they check: a real, repeatable process (see question 7 for the guardrails).
1. Plan → ask AI to break the ticket into components, states and edge cases
1. Scaffold → generate component + types + Storybook story from the design or API JSON
1. Implement → write the core logic yourself; AI autocompletes repetitive parts
1. Test → AI drafts RTL tests and edge cases; you review and fix assertions
1. Review → AI pre-review on the diff (bugs, a11y, perf) before human review
1. Document → PR description, README, changelog
1. Design-to-code → Figma screenshot to a first draft, then fix semantics, responsiveness and a11y
---
### 🔹 10. Keeping Frontend Code Quality High ⭐
> What they check: automation and team process, not "I write clean code".
- Automate → TypeScript strict, ESLint (react-hooks, jsx-a11y, import rules), Prettier, Husky + lint-staged, CI quality gates (tests, coverage, bundle-size budget, Lighthouse CI), SonarQube
- Architecture → feature-based folders, shared design system + Storybook, custom hooks for logic, small single-responsibility components, absolute imports
- Process → PR template and checklist, small PRs, at least one reviewer, CODEOWNERS, ADRs (Architecture Decision Records) for big choices, tech-debt tickets every sprint
- Measure → error rate (Sentry), Web Vitals, bundle size trend, flaky test count
💬 Say it like this: "Quality should be automated, not depend on memory. TypeScript strict, ESLint and Prettier in pre-commit hooks, CI gates for tests, bundle size and Lighthouse, a shared design system in Storybook, and small PRs with a review checklist."
---
### 🔹 11. CSS Box Model
> What they check: the basics plus box-sizing.
- Every element is a box: Content → Padding → Border → Margin (inside to outside)
- box-sizing: content-box (default) → width is content only, total = width + padding + border
- box-sizing: border-box → width includes padding + border, so layouts are predictable
```css
*, *::before, *::after { box-sizing: border-box; }
```
- Extras → vertical margins collapse between block elements (not in flex/grid), inline elements ignore vertical margin and width, outline doesn't take space
- Example → width 200px + padding 20px + border 5px: content-box total = 250px, border-box total = 200px
---
### 🔹 12. CSS Specificity
> What they check: how the browser decides which rule wins.
- Element / pseudo-element (div, ::before) → 0,0,1
- Class / attribute / pseudo-class (.btn, [type], :hover) → 0,1,0
- ID (#header) → 1,0,0
- Inline style → beats all selectors; !important beats everything (avoid)
- Same specificity → the last rule wins (source order)
- :where() has 0 specificity; :is(), :not(), :has() take the specificity of their strongest argument
- Cascade layers → @layer reset, base, components, utilities; a later layer wins regardless of specificity (the modern way to avoid specificity wars)
- Example → #nav .link (1,1,0) beats .nav .menu .link (0,3,0)
💬 Tip: keep specificity flat (BEM, CSS Modules, Tailwind) so you never need !important.
---
### 🔹 13. Core Principles of Responsive Design
> What they check: more than "use media queries".
1. Mobile-first → base styles for small screens, min-width media queries to enhance
1. Fluid layouts → %, fr, flexbox, grid (repeat(auto-fit, minmax(250px, 1fr))) instead of fixed px
1. Flexible images/media → max-width: 100%, srcset/sizes, picture, aspect-ratio to avoid CLS
1. Relative units and fluid type → rem, em, vw, clamp(1rem, 2.5vw, 2rem)
1. Breakpoints by content, not by devices
1. Container queries → a component adapts to its container (@container (min-width: 400px))
1. Viewport meta tag → width=device-width, initial-scale=1
1. Touch-friendly → tap targets ≥ 44px, no hover-only actions
1. Performance → lighter images on mobile, lazy loading
💬 Say it like this: "Mobile-first, fluid grids with flex and grid, flexible images with srcset, relative units and clamp for typography, breakpoints based on content, and container queries for reusable components."
---
### 🔹 14. Event Loop, High-Level Overview ⭐
> What they check: a clear mental model plus microtask vs macrotask.
- JS is single-threaded with one call stack. Async work goes to Web APIs (timers, fetch, DOM events); when done, callbacks wait in queues.
1. When the call stack is empty, run all microtasks (Promise .then, await continuations, queueMicrotask, MutationObserver)
1. The browser may render (requestAnimationFrame → style → layout → paint)
1. Take one macrotask (setTimeout, setInterval, events, MessageChannel), then repeat
```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// prints 1, 4, 3, 2
```
- Why it matters → long tasks (> 50ms) block clicks and hurt INP. Fix: split work, scheduler.yield() / setTimeout chunks, Web Workers, useTransition / useDeferredValue in React
💬 Say it like this: "The call stack runs sync code; async callbacks wait in queues. When the stack is empty, the event loop drains all microtasks first, lets the browser render, then takes the next macrotask. That's why promises run before setTimeout 0."
---
### ✍️ Practice Task
- Build the hover button with reduced-motion support and test it with the keyboard.
- Explain the event loop output above to a friend without notes.
