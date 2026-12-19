## Core Scenario Questions
Senior-level scenario questions with ready answers. For each one: what the interviewer is really checking (highlighted), the answer points to speak, and a short sample answer. Golden rule for any scenario: Context → Problem → Options → Decision & trade-offs → Result (with numbers if possible). Always plug in real examples from your own projects.
---
### 🔹 1. Microfrontend & Monorepo ⭐
> What they check: do you know when to use them (not just what they are) and the trade-offs.
- Microfrontend (MFE) → split one big UI into independently built and deployed apps owned by different teams (Header, Checkout, Account), composed at runtime
- Ways to compose → Module Federation (Webpack/Rspack/Vite plugin), iframes, Web Components, server-side/edge composition, single-spa
- ✅ Pros → independent deploys, team autonomy, gradual migration of legacy apps, smaller blast radius
- ❌ Cons → duplicate dependencies (bundle size), inconsistent UI, shared-state complexity, harder debugging, React version mismatch
- Rules → share React and the design system as singletons; communicate via URL, custom events or a tiny event bus (not a shared Redux store); one shell app owns routing and auth
- Monorepo → many apps/packages in one git repo (Nx, Turborepo, pnpm workspaces)
- ✅ Pros → shared code (ui-kit, utils, types), atomic changes across apps, one lint/test/TS config, affected-only builds with caching
- ❌ Cons → bigger CI if not cached, needs ownership rules (CODEOWNERS), tooling learning curve
- Key point → MFE is a runtime/deploy split; a monorepo is code organisation. MFEs inside a monorepo are very common
- When NOT to use MFE → small team, one product, no deploy bottleneck; a modular monolith is simpler
💬 Say it like this: "Microfrontends solve an organisational problem: many teams blocked on one deploy. I'd only use them when teams need independent releases. I'd use Module Federation with React and the design system as shared singletons, a shell app for routing and auth, and keep communication through the URL and events. For code sharing I'd put everything in a Turborepo/Nx monorepo so the ui-kit and types are shared and CI builds only affected apps."
---
### 🔹 2. Migrating an Old App ⭐
> What they check: risk management when moving jQuery / AngularJS / CRA / class components to modern React or Next.js. Never say "rewrite everything from scratch".
1. Audit → list pages, dependencies, pain points, traffic per page, test coverage
1. Set a goal and metrics → build time, bundle size, Lighthouse, bug count
1. Safety net first → add E2E tests (Playwright/Cypress) on critical flows before touching code
1. Strangler Fig pattern → new code lives beside old code; migrate route by route (reverse proxy or MFE) and retire old pieces gradually
1. Infra upgrade → CRA to Vite, JS to TypeScript (allowJs, strict step by step), upgrade React
1. Feature flags → release migrated pages to a % of users, compare errors and metrics, roll back fast
1. Keep shipping features → migration runs in parallel; rule: touch a file, leave it better
- Common traps → big-bang rewrite, migrating without tests, changing UI + logic + tech at the same time
💬 Say it like this: "I'd use the strangler pattern, no big-bang rewrite. First I add E2E tests on critical flows as a safety net, then migrate page by page behind feature flags, measure errors and performance, and roll out gradually. Business features continue in parallel."
---
### 🔹 3. Where Should This State Live? ⭐
> What they check: can you classify state, rather than "I put everything in Redux".
| Type | Example | Where |
| Local UI state | modal open, input value | useState / useReducer |
| Shared UI state | theme, sidebar, logged-in user | Context / Zustand / Redux |
| Server state (cache) | products, orders from API | React Query / RTK Query / SWR |
| URL state | filters, page, search, tab | query params (shareable, back button works) |
| Form state | big forms + validation | React Hook Form + Zod |
| Persistent | cart, preferences | localStorage / IndexedDB (never tokens in localStorage) |
- Keep state as close as possible to where it is used; lift only when needed
- Don't store derived data; calculate it (total = items.reduce(...)) and useMemo if expensive
- Normalize lists ({ ids: [], entities: {} } with createEntityAdapter) to avoid duplicates
- Server data is not client state: don't copy API responses into Redux by hand; use a cache library (loading, refetch, stale data)
- Context only for low-frequency changes; frequent updates re-render all consumers
💬 Say it like this: "First I ask what kind of state this is. Server data goes to React Query or RTK Query, filters go to the URL, form data to React Hook Form, local UI stays in useState, and only truly global client state goes to Redux or Zustand. I never store derived values and I normalize collections."
---
### 🔹 4. CI/CD Pipeline Flow ⭐
> What they check: do you understand the full path from commit to production.
1. Developer pushes a branch and opens a PR
1. CI (GitHub Actions / GitLab / Jenkins / Azure DevOps) → install (cached) → lint + Prettier → type-check (tsc --noEmit) → unit tests + coverage → build → bundle-size check → E2E on preview → security scan (npm audit / Snyk / SonarQube)
1. Preview deploy per PR (Vercel/Netlify/S3) → QA and designer review
1. Code review + all checks green → merge to main
1. CD → build once → deploy to staging → smoke tests → deploy to production (manual approval or auto)
1. Release strategy → feature flags, canary / blue-green, CDN cache invalidation, versioned assets
1. Monitor → Sentry errors, Web Vitals, logs → roll back quickly if errors spike
- Extras → Husky + lint-staged pre-commit hooks, conventional commits, env variables per environment (never secrets in the frontend bundle), build once and promote the same artifact
💬 Say it like this: "On every PR, CI runs lint, type-check, unit tests, build and E2E on a preview URL. After review and merge, the same artifact goes to staging, smoke tests run, then production with a feature flag or canary. Sentry and Web Vitals monitor the release, and we can roll back in minutes."
---
### 🔹 5. Testing Strategy, End to End
> What they check: testing pyramid / trophy, what you test and what you skip.
- Static → TypeScript + ESLint catch typos and type bugs for free
- Unit → Jest/Vitest for pure functions, utils, reducers, custom hooks
- Integration (most value) → React Testing Library: render a component with its children, click/type like a user, assert what the user sees; mock APIs with MSW
- E2E → Playwright/Cypress only for critical journeys (login, checkout, payment); few but important
- Others → visual regression (Chromatic/Storybook), accessibility (jest-axe / axe in Playwright), performance (Lighthouse CI)
- Principles → test behaviour, not implementation; query by role/label; coverage is a signal, not a goal (~70–80% meaningful); every production bug gets a reproducing test first; tests run in CI and flaky tests are fixed or quarantined
💬 Say it like this: "I follow the testing trophy: TypeScript and ESLint as the base, unit tests for logic, most effort on integration tests with React Testing Library and MSW, and a small set of Playwright E2E tests for business-critical flows. Everything runs in CI, and every production bug gets a regression test."
---
### 🔹 6. Bug Happens Only in Production ⭐
> What they check: calm, systematic debugging and communication.
1. Assess impact → how many users, which flow? If critical, roll back or turn off the feature flag first, then debug
1. Collect data → Sentry error + stack trace (with source maps uploaded privately), browser/device/OS, time, release version, network logs, session replay (LogRocket / Sentry Replay)
1. Find what's different in prod → minified build or tree-shaking, env variables / API URL / flags, real data (nulls, huge lists, special characters, locales/timezones), CDN serving an old chunk (ChunkLoadError after deploy), CORS/CSP/HTTPS/cookies (SameSite, Secure), third-party scripts and ad blockers, old browsers missing polyfills, race conditions on slow networks
1. Reproduce → run the prod build locally (npm run build && npm start), point to staging with prod-like data, throttle the network, use the same browser
1. Fix + regression test → hotfix through the pipeline (no direct edits)
1. Postmortem → root cause, add monitoring/alerts, blameless notes
💬 Say it like this: "First I check impact; if it's serious I roll back or disable the flag. Then I use Sentry with source maps and session replay to find the exact error, compare prod and local differences like env vars, data and caching, reproduce with a production build, fix it with a regression test, and write a short postmortem."
---
### 🔹 7. How Do You Use AI Coding Tools?
> What they check: you are productive with AI but still responsible for quality and security.
- Where → boilerplate (components, types from API JSON, slices, form schemas), unit tests and edge cases, mock data, explaining legacy code, refactoring ideas, regex, debugging hypotheses, docs and PR descriptions, quick UI prototypes
- Guardrails → review every line (you own the code); never paste secrets, customer data or confidential code into unapproved tools; verify against official docs (AI can invent APIs or use old versions); run tests, lint and type-check; check accessibility and performance
- Give good context → file structure, conventions and examples produce better output
💬 Say it like this: "I use AI as a pair programmer for boilerplate, tests, explaining legacy code and first drafts. It speeds up routine work, but I review every line, verify APIs against docs, never share confidential data, and all code still goes through tests and code review."
---
### ✍️ Practice Task
- Prepare one real story from your projects for each of the 7 questions.
- Say each "Say it like this" answer out loud in your own words in under 90 seconds.
