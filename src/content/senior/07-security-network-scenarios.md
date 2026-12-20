## Security & Network Scenarios
Frontend security questions are common even for non-security roles. Know the attack, the fix, and which part the backend must own.
---
### 🔹 56. Showing User-Written HTML (Comments, Rich Text) ⭐
> What they check: XSS (Cross-Site Scripting) awareness.
- XSS = an attacker's script runs in another user's browser (steals tokens, acts as the user)
- React escapes text by default, so {comment} is safe; the danger is dangerouslySetInnerHTML, innerHTML, href="javascript:..." and eval
- If you must render HTML, sanitize it with DOMPurify first, and only allow http/https links
- Add a Content Security Policy (CSP) header as a second wall, and keep tokens in httpOnly cookies so stolen JS can't read them
```jsx
import DOMPurify from "dompurify";

function Comment({ html }) {
  return <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />;
}
```
💬 Say it like this: "React escapes output by default. The risk starts with dangerouslySetInnerHTML, so I sanitize with DOMPurify, add a CSP header, and keep auth tokens in httpOnly cookies."
---
### 🔹 57. What Is CSRF and How Do You Prevent It?
> What they check: cookie-based auth risks.
- CSRF (Cross-Site Request Forgery) = another site makes the user's browser send a request to your API, and the browser attaches your cookies automatically
- Defences → SameSite=Lax or Strict cookies, CSRF tokens for state-changing requests, check Origin/Referer on the server, never change data with GET
- Token-in-header auth (Authorization: Bearer) isn't sent automatically, so it isn't CSRF-prone, but it is more exposed to XSS
---
### 🔹 58. An API Key Was Put in a Frontend .env File ⭐
> What they check: knowing that nothing in the bundle is secret.
- Everything shipped to the browser can be read in DevTools: VITE_ / NEXT_PUBLIC_ / REACT_APP_ variables are inlined into the JS
- Only publishable keys belong in the frontend (Stripe publishable key, Maps key restricted by domain)
- Secret keys stay on a server: call your own backend (or a Next.js Route Handler / Server Action) which calls the third party
- If a secret leaked: rotate it immediately, remove it from git history, check usage logs
💬 Say it like this: "Frontend env variables are public by definition. Secrets live on the server; the browser only talks to my backend, and if one ever leaks I rotate it right away."
---
### 🔹 59. Someone Embeds Our Site in an iframe (Clickjacking)
- Clickjacking = your page is loaded invisibly in an iframe and users are tricked into clicking buttons
- Fix with headers: Content-Security-Policy: frame-ancestors 'self' (modern) or X-Frame-Options: DENY / SAMEORIGIN
- Also useful headers: Strict-Transport-Security (HTTPS only), X-Content-Type-Options: nosniff, Referrer-Policy
---
### 🔹 60. Explaining What Happens When You Type a URL ⭐
> What they check: networking and rendering basics end to end.
1. DNS lookup turns the domain into an IP (browser cache → OS → resolver)
1. TCP connection + TLS handshake for HTTPS (HTTP/2 or HTTP/3 over QUIC)
1. The browser sends the HTTP request; CDN or server responds with HTML (maybe a redirect or a cached copy)
1. The browser parses HTML into the DOM, fetches CSS/JS/images, builds the CSSOM
1. Render tree → layout → paint → composite; JS runs and hydrates for interactivity
- Mention where you'd optimise: CDN, caching headers, preconnect, fewer render-blocking resources, compression
---
### 🔹 61. Users See an Old Version After Deploy
> What they check: browser caching and cache busting.
- Build tools add a content hash to file names (app.3f9a1c.js), so new code gets a new URL
- Cache hashed assets for a long time (Cache-Control: public, max-age=31536000, immutable)
- Never long-cache index.html (no-cache), because it points to the new hashed files
- Service workers can keep serving old files: show a "New version available, reload" prompt
- Handle ChunkLoadError after deploys by reloading once
---
### 🔹 62. Third-Party Scripts (Analytics, Ads, Chat) Slow the Site
- Measure first (Lighthouse "Reduce the impact of third-party code", Performance panel)
- Load them async/defer or after the page is interactive; lazy-load chat widgets on click
- Remove scripts nobody uses; use a tag manager carefully
- Use preconnect for essential third-party domains; consider running analytics in a Web Worker (Partytown)
- Each script is also a security risk: use Subresource Integrity (integrity attribute) for CDN scripts
---
### 🔹 63. REST vs GraphQL: Which Would You Pick?
- REST → simple, cacheable HTTP endpoints, great for CRUD and public APIs; can over-fetch or need many calls
- GraphQL → the client asks for exactly the fields it needs in one request, strong typing; needs more setup, caching is harder, risk of expensive queries
- Pick by need: many different screens needing different shapes of the same data → GraphQL; simple resources and HTTP caching → REST
- tRPC is a third option for full-stack TypeScript apps
---
### ✍️ Practice Task
- Open DevTools on a site you built and search the JS bundle for "key" or "secret".
- Check your project's response headers for CSP, HSTS and frame-ancestors.
