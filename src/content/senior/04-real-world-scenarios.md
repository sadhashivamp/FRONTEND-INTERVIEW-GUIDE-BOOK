## Real-World Senior Scenarios
Performance, security, releases, design systems and teamwork: the situations that separate senior engineers. End with the last-minute checklist.
---
### 🔹 22. "Our Page Loads Slowly, Fix It" ⭐
> What they check: a metrics-driven approach to Core Web Vitals.
- Measure → Lighthouse, PageSpeed Insights, WebPageTest, Chrome Performance tab, real-user data (web-vitals lib / Vercel / Datadog RUM)
- Core Web Vitals → LCP < 2.5s (loading), INP < 200ms (interaction), CLS < 0.1 (layout stability)
- LCP → optimise the hero image (WebP/AVIF, fetchpriority="high", preload, never lazy-load it), SSR/SSG, CDN, less render-blocking CSS/JS, font-display: swap
- INP → break long tasks, less JS on the main thread, debounce handlers, useTransition, Web Workers
- CLS → width/height or aspect-ratio on images, reserve space for ads and banners, don't insert content above existing content
- JS → code splitting (React.lazy, dynamic import per route), tree shaking, remove heavy libs (moment → date-fns/dayjs), bundle analyzer
- Network → HTTP caching, Brotli compression, prefetch next routes, React Query caching
💬 Say it like this: "I measure with Lighthouse and real-user Web Vitals, find which metric is bad, fix the biggest cause, usually the hero image, a large JS bundle or long tasks, and add a performance budget in CI so it doesn't regress."
---
### 🔹 23. Bundle Size Suddenly Grew by 300KB
- Run webpack-bundle-analyzer / vite-bundle-visualizer / source-map-explorer and compare with the previous build
- Find the new import: full lodash instead of lodash/debounce, a whole icon library, duplicate React versions
- Fix with named/path imports, lazy loading, lighter alternatives; prevent it with a size-limit check in CI
---
### 🔹 24. Where to Store Tokens? Token Expires Mid-Session ⭐
> What they check: security awareness (XSS and CSRF).
- Best → httpOnly + Secure + SameSite cookies (JS can't read them, so XSS can't steal them); short-lived access token, refresh token in an httpOnly cookie
- Avoid localStorage for tokens; if you must hold a token in JS, keep it in memory
- Expiry flow → API returns 401 → an axios interceptor calls /refresh once, queues other failed requests and retries them with the new token; if refresh fails → log out and redirect to login (save the return URL)
- Protect routes on the client and the server (Next.js middleware); the backend is the real security
---
### 🔹 25. Release a Risky Feature Safely
- Feature flags (LaunchDarkly, Unleash, GrowthBook or simple config) → internal users → 5% → 25% → 100%
- Watch error rate and metrics; use the kill switch to turn it off instantly without a redeploy
- Use the same flags for A/B tests, and clean up old flags (tech debt)
---
### 🔹 26. Building a Shared Design System for Many Teams
- Design tokens (colors, spacing, typography) → accessible base components (Button, Input, Modal), possibly on Radix / Headless UI / MUI
- Documented in Storybook → published as a versioned npm package (semantic versioning, changesets, changelog)
- Visual regression tests (Chromatic) → migration guides for breaking changes
- Get designers and developers to agree on the API (prop names, variants)
---
### 🔹 27. Accessibility Audit Failed / Must Meet WCAG 2.2 AA
- Semantic HTML first (button, not div onClick), labels for inputs, alt text, contrast ≥ 4.5:1, keyboard navigation and visible focus, focus trap in modals with focus returned on close, aria-live for toasts and errors, a skip link, reduced motion respected
- Tools → axe DevTools, Lighthouse, jest-axe, eslint-plugin-jsx-a11y, screen readers (NVDA/VoiceOver)
- Process → fix critical issues first (forms, navigation), add a11y checks to CI and the PR checklist
---
### 🔹 28. Backend API Isn't Ready but You Must Build the UI
- Agree on an API contract first (OpenAPI/Swagger or TypeScript types)
- Mock with MSW (the same mocks serve tests and Storybook) and build all states: loading, empty, error, success
- Switch to the real API with an env flag; generate types from OpenAPI (openapi-typescript) so mismatches show as TS errors
---
### 🔹 29. Show Real-Time Data
- Options → polling (simple, React Query refetchInterval), SSE (server → client, auto-reconnect), WebSockets (two-way: chat, collaboration)
- Reconnect with backoff, pause when the tab is hidden (visibilitychange), throttle UI updates, merge updates into the cache instead of refetching everything, close the connection on unmount
---
### 🔹 30. Slow Network & Optimistic UI
- Optimistic update → update the UI immediately (like button, add to cart), send the request, roll back with a toast on error (React Query onMutate/onError, React 19 useOptimistic)
- Retries with exponential backoff, skeleton loaders, offline banner (navigator.onLine), Service Worker / PWA caching, idempotent requests to avoid double orders
---
### 🔹 31. Multi-language App Including Arabic (RTL)
- i18n library (react-i18next, next-intl), translation keys instead of hard-coded text, lazy-loaded language files, plurals and interpolation, Intl for dates, numbers and currency
- RTL → html dir="rtl" lang="ar", CSS logical properties (margin-inline-start, padding-inline-end) instead of left/right, flip directional icons, test with long text (German) and RTL
---
### 🔹 32. Move a React SPA to Next.js for SEO
- Why → an SPA sends empty HTML, hurting SEO and LCP; Next.js gives SSR/SSG/ISR, the Metadata API, image optimisation and routing
- Plan → start with public SEO pages (home, product, blog); pick rendering per page (SSG for static, ISR for products, SSR for personalised); Server Components for data, client components only for interactivity; move window/localStorage use into client components or useEffect; redirects for old URLs; measure Core Web Vitals before and after
---
### 🔹 33. Two Senior Devs Disagree on an Approach ⭐
> What they check: maturity and collaboration.
- Focus on the problem, not the person → list options with trade-offs (performance, effort, maintainability) → a small POC or benchmark if needed → follow team conventions or write an ADR → if still stuck, decide with the tech lead and "disagree and commit"
- In code review → be kind and specific, explain why, separate blockers from nits, suggest code, approve when it's good enough
💬 Say it like this: "I move the discussion from opinions to data with a quick POC or benchmark, document the decision in an ADR, and once it's decided I fully commit even if it wasn't my option."
---
### 🔹 34. Joining a Team with a Messy Legacy Codebase: First 90 Days
- Weeks 1–2 → run the app, read the docs, ship a small bug fix, map the architecture and pain points
- Month 1 → talk to PM, QA and designers, check error logs and metrics, list tech debt by impact
- Months 2–3 → propose improvements with business value (faster builds, fewer bugs), add tests and lint gradually, lead one improvement end to end
---
### 🔹 35. Production Incident on Release Day
- Stay calm → communicate early (status channel, stakeholders) → stop the bleeding (rollback or flag off) → find the root cause with logs and Sentry → fix with a test → blameless postmortem with action items (alerts, tests, checklist)
---
### 🏁 Last-minute Checklist
- Always answer with Context → Problem → Options → Decision → Result
- Mention trade-offs; seniors never say "always" or "never"
- Mention measurement (Profiler, Lighthouse, Sentry, Web Vitals) before optimisation
- Mention testing, a11y, security and monitoring in every design answer
- Prepare 3 real stories from your own projects: a performance win, a production bug you solved, and a migration or refactor you led
---
### ✍️ Practice Task
- Write your 3 project stories using Context → Problem → Options → Decision → Result.
- Pick 5 scenarios from this page and answer them out loud in under 2 minutes each.
