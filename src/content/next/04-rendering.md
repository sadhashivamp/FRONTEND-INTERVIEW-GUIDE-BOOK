## Rendering Strategies: CSR, SSR, SSG, ISR ⭐
This is the most asked Next.js interview topic. Rendering strategy decides where and when the HTML for a page is created.
---
### 🔹 Rendering
> Rendering is the process of turning components and data into HTML that the browser can show. It can happen in the browser (client) or on the server, and on the server it can happen at build time or at request time.
---
### 🔹 CSR (Client-Side Rendering)
> In CSR, the server sends an almost empty HTML file and a JavaScript bundle. The browser runs the JS, fetches data and builds the page. This is how a normal React (Vite) app works.
- ✅ Rich interactivity, cheap server
- ❌ Slow first load, blank screen until JS runs, weaker SEO
- Use for: dashboards and admin panels behind login
---
### 🔹 SSR (Server-Side Rendering) ⭐
> In SSR, the server generates full HTML for each request with fresh data, sends it to the browser, and then React hydrates it to make it interactive.
- ✅ Always fresh, good SEO, personalized content
- ❌ Slower response (server works on every request), more server cost
- Use for: user-specific pages, search results, frequently changing data
---
### 🔹 SSG (Static Site Generation) ⭐
> In SSG, HTML is generated once at build time and served from a CDN for every request.
- ✅ Fastest, cheap, great SEO
- ❌ Data can be outdated until the next build
- Use for: blogs, docs, marketing pages
---
### 🔹 ISR (Incremental Static Regeneration) ⭐
> ISR is SSG plus automatic background updates. Pages are static, but after the revalidate time passes, the next request triggers regeneration in the background; users get the cached page and then the updated one.
- ✅ Static speed + fresh-enough data, no full rebuild
- Use for: product listings, news, e-commerce catalogs
---
### ⚖️ Comparison Table
| | CSR | SSR | SSG | ISR |
| HTML created | Browser | Server, every request | Build time | Build time + background refresh |
| First load | Slow | Medium | Fastest | Fastest |
| Data freshness | Fresh | Always fresh | Stale until rebuild | Fresh every N seconds |
| SEO | Weak | Strong | Strong | Strong |
| Server cost | Low | High | Very low | Low |
---
### 🔹 In the App Router
```js
fetch(url, { cache: "force-cache" });     // SSG
fetch(url, { cache: "no-store" });        // SSR
fetch(url, { next: { revalidate: 60 } }); // ISR
// CSR → "use client" + useEffect / React Query
```
---
### 🔹 Hydration ⭐
> Hydration is the step where React, running in the browser, attaches event handlers and state to server-rendered HTML so it becomes interactive. If the HTML from the server and the first client render don't match, React shows a hydration error.
- Causes: Date.now(), Math.random(), window/localStorage in render, invalid HTML nesting (div inside p)
- Fixes: read browser-only values in useEffect, render them after mount, or use suppressHydrationWarning for small text like timestamps
---
### 🔹 Streaming & Partial Prerendering
> Streaming sends HTML in chunks as each part is ready (Suspense boundaries). Partial Prerendering (PPR) serves a static shell instantly and streams the dynamic parts into it.
---
### 🎯 Interview Questions
- Explain CSR, SSR, SSG and ISR with examples. ⭐ → CSR builds the page in the browser (dashboards); SSR builds HTML per request on the server (personalized pages); SSG builds HTML once at build time (blogs, docs); ISR is SSG that regenerates in the background after a revalidate time (product catalogs).
- Which one would you use for an e-commerce product page? Why? → ISR or SSG for the product details (fast, SEO-friendly, refreshed periodically), with client-side parts for the cart and user-specific data.
- What is hydration? What causes hydration mismatch? → React attaching events and state to server HTML in the browser. Mismatch happens when the first client render differs from the server HTML: Date.now(), Math.random(), window/localStorage in render, or invalid nesting.
- How do you choose SSR vs SSG? → Use SSG when data is the same for everyone and changes rarely; use SSR when data must be fresh on every request or depends on the user (cookies, search params).
- What is streaming? → Sending HTML in chunks as Suspense boundaries resolve, so users see the page shell immediately and slow parts arrive later.
### ✍️ Practice Task
- Build the same page 3 ways (no-store, force-cache, revalidate) and compare build output.
- Cause a hydration error on purpose with Date.now() and fix it.
