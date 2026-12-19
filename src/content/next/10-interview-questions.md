## Top Next.js Interview Questions
The most asked Next.js questions for frontend interviews, with short and clear answers. Say the answer out loud first, then tap Show answer.
---
### 🎯 Interview Questions
- What is Next.js? Why use it over plain React? ⭐ → A React framework that adds file-based routing, server-side rendering, static generation, API routes, image/font optimization and full-stack features. It gives better SEO, faster first load and less setup than a plain React SPA.
- Difference between CSR, SSR, SSG and ISR? ⭐ → CSR renders in the browser. SSR renders HTML on the server on every request. SSG builds HTML once at build time. ISR is SSG that regenerates pages in the background after a time (revalidate).
- App Router vs Pages Router? → The App Router (app/ folder) uses React Server Components by default, nested layouts, streaming and server actions. The Pages Router (pages/ folder) is the older system using getServerSideProps, getStaticProps and client components.
- Server Components vs Client Components? ⭐ → Server Components run only on the server, can fetch data directly and send no JS to the browser. Client Components ("use client") run in the browser and can use state, effects and event handlers.
- When do you need "use client"? → When the component uses useState, useEffect, other hooks, event handlers (onClick), browser APIs (window, localStorage) or client-only libraries.
- How does data fetching work in the App Router? → Server Components can be async and fetch data directly with fetch or a database call. Caching is controlled with options like cache: "no-store" or next: { revalidate: 60 }.
- What are layout.js, page.js, loading.js and error.js? → layout wraps pages and keeps state between navigations, page is the route's UI, loading shows a Suspense fallback while loading, and error is an error boundary for the route.
- What are dynamic routes? → Routes with a variable segment using square brackets, like app/products/[id]/page.js, where params.id gives the value. [...slug] catches all segments.
- What is middleware in Next.js? → Code in middleware.js that runs before a request is completed, used for redirects, authentication checks, rewrites and headers.
- What are Server Actions? → Async functions marked "use server" that run on the server and can be called directly from forms or client components to mutate data, without creating an API route.
- What are Route Handlers? → API endpoints in the App Router created with route.js files exporting GET, POST, etc. (replacement for pages/api).
- How does next/image optimize images? → It automatically resizes, serves modern formats (WebP/AVIF), lazy loads, and requires width/height to prevent layout shift.
- How do you handle SEO in Next.js? → Export a metadata object or generateMetadata function from layouts/pages to set title, description and Open Graph tags; server rendering gives crawlers full HTML.
- What is hydration? What causes hydration errors? ⭐ → Hydration is React attaching event handlers to server-rendered HTML. Errors happen when server and client render different output (e.g. using Date.now(), window or random values during render).
- Link vs a tag vs router.push? → Link does client-side navigation with prefetching. An a tag reloads the page. useRouter().push navigates in code.
- How do environment variables work? → Variables in .env files are server-only by default. Prefix with NEXT_PUBLIC_ to expose them to the browser.
- What is streaming? → Sending parts of the page to the browser as soon as they are ready using Suspense boundaries and loading.js, instead of waiting for the whole page.
- How do you deploy a Next.js app? → Vercel (zero config), or any Node server with next build and next start, Docker, or a static export (output: "export") for fully static sites.
### ✍️ Practice Task
- Answer all 18 questions out loud without looking.
- Explain CSR vs SSR vs SSG vs ISR with a real example for each.
