## Next.js Introduction & Project Structure
Next.js is the most popular React framework. It takes React (a UI library) and adds everything a production app needs: routing, rendering on the server, data fetching, APIs and optimizations.
---
### 🔹 Next.js ⭐
> Next.js is an open-source React framework created by Vercel for building full-stack web applications. It provides file-based routing, server-side rendering (SSR), static site generation (SSG), React Server Components, API routes, and built-in optimizations for images, fonts and scripts.
---
### ⚖️ Why Next.js? (vs plain React)
| Feature | React (Vite SPA) | Next.js |
| Routing | Add React Router | Built-in file-based |
| Rendering | Client only (CSR) | CSR, SSR, SSG, ISR, streaming |
| SEO | Weak | Strong |
| Backend / APIs | Separate server | Route Handlers, Server Actions |
| Image / font optimization | Manual | Built-in |
| Code splitting | Manual | Automatic per route |
---
### 🔹 Framework vs Library
> React is a library: it only handles the UI and we choose the rest. Next.js is a framework: it gives a full structure (routing, rendering, build tooling) and conventions we follow.
---
### 🔹 Create a Project
```bash
npx create-next-app@latest pps-store
# TypeScript? Yes  ESLint? Yes  Tailwind? Yes  App Router? Yes  src/ dir? optional
cd pps-store
npm run dev   # http://localhost:3000
```
---
### 🔹 Project Structure (App Router)
```text
pps-store/
  app/
    layout.tsx          → root layout (html, body)
    page.tsx            → home page "/"
    globals.css
    products/
      page.tsx          → "/products"
      [id]/page.tsx     → "/products/:id"
    api/
      products/route.ts → API endpoint
  components/           → reusable UI
  lib/                  → helpers, db, utils
  public/               → static files (images, favicon) served from "/"
  next.config.js        → Next.js settings
  middleware.ts         → runs before requests
  .env.local            → environment variables
  package.json
```
---
### 🔹 App Router vs Pages Router ⭐
> Next.js has two routing systems. The App Router (app/ folder, Next 13+) is the modern one with Server Components, nested layouts and streaming. The Pages Router (pages/ folder) is the older one, still used in many existing projects. New projects should use the App Router.
---
### 🔹 Key Features Overview
- File-based routing with nested layouts
- Server & Client Components
- Multiple rendering strategies (CSR, SSR, SSG, ISR)
- Data fetching with caching and revalidation
- Server Actions and Route Handlers (full-stack)
- Middleware for auth and redirects
- next/image, next/font, next/script optimizations
- Metadata API for SEO
- Turbopack fast dev server
---
### 🔹 Scripts
```bash
npm run dev     # development with fast refresh
npm run build   # production build (shows static vs dynamic routes)
npm run start   # run production server
npm run lint
```
---
### 🎯 Interview Questions
- What is Next.js? Why use it instead of plain React? → A React framework that adds file-based routing, server rendering (SSR/SSG/ISR), Server Components, APIs and built-in optimizations, giving better SEO and performance than a client-only SPA.
- Is Next.js a library or a framework? → A framework: it provides structure and conventions for routing, rendering and building. React itself is a library.
- Explain the Next.js project structure. → app/ holds routes (folders = URL segments, page/layout files), public/ static files, components/ and lib/ shared code, plus next.config.js, middleware.ts and .env files.
- What is the public folder used for? → Static files served from the site root, e.g. public/logo.png is available at /logo.png.
- App Router vs Pages Router? → App Router (app/) is modern with Server Components, nested layouts, streaming and Server Actions; Pages Router (pages/) is the older system with getServerSideProps/getStaticProps.
- What does next build output tell you? → Each route's size and whether it is static (prerendered), SSG, or dynamic (rendered per request), plus shared JS size.
### ✍️ Practice Task
- Create a Next.js app with TypeScript, Tailwind and App Router.
- Add /products and /products/[id] pages and run next build.
