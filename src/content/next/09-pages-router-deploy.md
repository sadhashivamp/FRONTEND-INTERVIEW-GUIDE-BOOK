## Pages Router & Deployment
Many existing companies still use the Pages Router (pages/ folder). Interviewers often ask getServerSideProps vs getStaticProps, so know both routers.
---
### 🔹 Pages Router
> The Pages Router is Next.js's original routing system where every file inside the pages/ folder becomes a route. Data is fetched with special functions (getServerSideProps, getStaticProps, getStaticPaths), and all components are client components that are pre-rendered on the server.
```text
pages/
  index.js          → /
  about.js          → /about
  products/[id].js  → /products/:id
  _app.js           → wraps all pages (global layout, providers)
  _document.js      → custom html / body
  api/hello.js      → /api/hello (API route)
```
---
### 🔹 getServerSideProps (SSR) ⭐
> getServerSideProps runs on the server on every request and passes data as props to the page. Use it for data that changes on every request or depends on the user (cookies, auth).
```js
export async function getServerSideProps(context) {
  const res = await fetch("https://api.example.com/orders", {
    headers: { cookie: context.req.headers.cookie || "" },
  });
  const orders = await res.json();
  return { props: { orders } };
}
```
---
### 🔹 getStaticProps (SSG / ISR) ⭐
> getStaticProps runs at build time and creates static HTML. Adding revalidate turns on ISR, regenerating the page in the background after the given seconds.
```js
export async function getStaticProps() {
  const products = await fetch("https://fakestoreapi.com/products").then((r) => r.json());
  return { props: { products }, revalidate: 60 }; // ISR every 60s
}
```
---
### 🔹 getStaticPaths
> For dynamic routes with SSG, getStaticPaths tells Next.js which paths to pre-build. fallback controls what happens for paths not built yet.
```js
export async function getStaticPaths() {
  const products = await getProducts();
  return {
    paths: products.map((p) => ({ params: { id: String(p.id) } })),
    fallback: "blocking", // false | true | "blocking"
  };
}
```
- false → unknown paths show 404
- true → show a fallback UI, then render the page in the background
- "blocking" → server-render the new page on first request (no fallback UI), then cache it
---
### ⚖️ Pages Router vs App Router
| | Pages Router | App Router |
| Folder | pages/ | app/ |
| Default components | Client | Server |
| Data fetching | getServerSideProps / getStaticProps | async components + fetch |
| Layouts | _app.js (one) | Nested layout.js |
| API | pages/api | route.js handlers |
| Streaming / Server Actions | ❌ | ✅ |
---
### 🔹 Deployment Options
- Vercel → made by the Next.js team, zero config, preview deployments for every PR
- Node server → next build + next start (PM2, AWS EC2)
- Docker → output: "standalone" for small images
- Static export → output: "export" (no SSR, no server features)
- Other platforms → Netlify, AWS Amplify, Cloudflare
---
### 🔹 Environment Variables
> .env.local holds secrets for local development. Variables are server-only unless prefixed with NEXT_PUBLIC_, which inlines them into the browser bundle at build time.
```bash
DATABASE_URL=postgres://...          # server only
NEXT_PUBLIC_API_URL=https://api.com  # available in browser
```
---
### 🎯 Interview Questions
- Difference between getServerSideProps and getStaticProps? ⭐ → getServerSideProps runs on every request (SSR, fresh or user-specific data); getStaticProps runs at build time (SSG), optionally with revalidate for ISR.
- What does revalidate do in getStaticProps? → Enables ISR: after that many seconds, the next request triggers a background regeneration of the page.
- What is getStaticPaths? What do the fallback values mean? → It lists dynamic paths to prebuild. false = 404 for others; true = fallback UI then render; "blocking" = server-render on first request, then cache.
- What are _app.js and _document.js? → _app wraps every page (global layout, providers, CSS); _document customizes the html and body markup rendered on the server.
- Pages Router vs App Router? → Pages uses client components and getXxxProps for data; App uses Server Components, async fetch, nested layouts, streaming and Server Actions.
- How do you expose an env variable to the browser? → Prefix it with NEXT_PUBLIC_; it is inlined into the client bundle at build time.
### ✍️ Practice Task
- Build a product list page with getStaticProps + revalidate.
- Deploy a Next.js app to Vercel.
