## Networking & Web Security
Frontend developers call APIs every day, so interviews check that you understand HTTP basics, CORS errors, and how to protect users from attacks like XSS and CSRF.
---
### 🔹 HTTP Methods ⭐
> HTTP methods tell the server what action to do with a resource.
| Method | Purpose | Has body? | Idempotent? |
| GET | Read data | No | Yes |
| POST | Create data | Yes | No |
| PUT | Replace a whole resource | Yes | Yes |
| PATCH | Update part of a resource | Yes | Not always |
| DELETE | Remove a resource | Usually no | Yes |
- Idempotent means sending the same request many times has the same effect as sending it once.
---
### 🔹 HTTP Status Codes ⭐
> Status codes tell the client what happened with the request. The first digit gives the group.
| Code | Meaning |
| 200 OK | Success |
| 201 Created | New resource created (after POST) |
| 204 No Content | Success, no body (often after DELETE) |
| 301 / 302 | Moved permanently / temporarily (redirect) |
| 304 Not Modified | Use the cached version |
| 400 Bad Request | Invalid input |
| 401 Unauthorized | Not logged in / invalid token |
| 403 Forbidden | Logged in but not allowed |
| 404 Not Found | Resource does not exist |
| 429 Too Many Requests | Rate limited |
| 500 Internal Server Error | Server crashed |
| 503 Service Unavailable | Server down or overloaded |
---
### 🔹 REST API
> REST is a style of designing APIs around resources (nouns in URLs) and HTTP methods (verbs). Each request is stateless: it carries everything the server needs, like an auth token.
```text
GET    /api/users        → list users
GET    /api/users/42     → get one user
POST   /api/users        → create a user
PATCH  /api/users/42     → update a user
DELETE /api/users/42     → delete a user
```
---
### 🔹 Same-Origin Policy & CORS ⭐
> The Same-Origin Policy stops a page from reading responses from a different origin (protocol + domain + port). CORS (Cross-Origin Resource Sharing) is how a server allows it, by sending headers like Access-Control-Allow-Origin. A CORS error must be fixed on the server (or with a proxy), not in frontend code.
```text
Page:  https://myapp.com
API:   https://api.other.com   → different origin

Server response header needed:
Access-Control-Allow-Origin: https://myapp.com
```
---
### 🔹 Preflight Request
> For "non-simple" requests (like PUT/DELETE, JSON content type, or custom headers such as Authorization), the browser first sends an OPTIONS request to ask the server if the real request is allowed. If the server's answer does not allow it, the browser blocks the real request.
---
### 🔹 XSS (Cross-Site Scripting) ⭐
> XSS is when an attacker gets their JavaScript to run on your page, usually by injecting it through user input that is rendered as HTML. It can steal tokens, cookies and data.
```js
// ❌ Vulnerable: user input rendered as HTML
comment.innerHTML = userInput; // "<img src=x onerror=stealCookies()>"

// ✅ Safe: render as text
comment.textContent = userInput;
```
- Prevention: use textContent (React escapes by default), avoid innerHTML / dangerouslySetInnerHTML, sanitize HTML with a library like DOMPurify, set a Content Security Policy, store tokens in HttpOnly cookies.
---
### 🔹 CSRF (Cross-Site Request Forgery)
> CSRF tricks a logged-in user's browser into sending an unwanted request to another site (for example, a transfer), because the browser automatically attaches that site's cookies.
- Prevention: SameSite=Lax or Strict cookies, CSRF tokens in forms, checking the Origin header, never changing data with GET requests.
---
### ⚖️ XSS vs CSRF
| XSS | CSRF |
| Attacker runs script on your site | Attacker sends requests as the user |
| Exploits trust the user has in the site | Exploits trust the site has in the browser |
| Fix: escape output, CSP, sanitize | Fix: SameSite cookies, CSRF tokens |
---
### 🔹 Content Security Policy (CSP)
> CSP is a response header that tells the browser which sources of scripts, styles and images are allowed. Even if an attacker injects a script tag, the browser refuses to run scripts from unapproved sources.
```text
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.example.com
```
---
### 🔹 Authentication: Cookies vs Tokens
> Session cookies are sent automatically by the browser. Tokens like JWT are usually sent in the Authorization header. Storing a token in localStorage is easy but readable by any XSS script; HttpOnly cookies are safer.
```js
fetch("/api/profile", {
  headers: { Authorization: `Bearer ${token}` },
});
```
---
### 🔹 HTTPS
> HTTPS encrypts traffic between the browser and the server using TLS, so nobody in the middle can read or change it. Service workers, geolocation and secure cookies require HTTPS.
---
### 🎯 Interview Questions
- What is CORS and how do you fix a CORS error? → A browser rule for cross-origin requests; the server must send Access-Control-Allow-Origin (or use a proxy in development).
- What is a preflight request? → An OPTIONS request the browser sends first for non-simple requests.
- Difference between 401 and 403? → 401: not authenticated; 403: authenticated but not allowed.
- Difference between PUT and PATCH? → PUT replaces the whole resource; PATCH updates part of it.
- What is XSS and how do you prevent it? → Injected scripts running on your page; escape output, avoid innerHTML, sanitize, use CSP.
- What is CSRF and how do you prevent it? → Forged requests using the user's cookies; SameSite cookies and CSRF tokens.
- Where should you store a JWT? → An HttpOnly, Secure, SameSite cookie is safest; localStorage is exposed to XSS.
### ✍️ Practice Task
- Call a public API from a different origin and inspect the CORS headers in DevTools → Network.
- Render a comment with innerHTML and with textContent and compare what happens with a <b> tag.
- Map each status code you see in your project's API calls to its meaning.
