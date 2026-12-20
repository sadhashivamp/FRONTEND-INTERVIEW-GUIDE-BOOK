## JavaScript & Browser Scenarios
Everyday problems every frontend developer meets: double clicks, scroll handlers, tabs, uploads, time zones and frozen screens. Interviewers love these because there is no single "textbook" answer.
---
### 🔹 36. User Clicks "Pay" Twice and Gets Charged Twice ⭐
> What they check: preventing duplicate submits on the client and making the server safe too.
- Disable the button and show a loading state as soon as the request starts; re-enable it in finally
- Guard in code with a ref or flag so a fast second click (before re-render) is ignored
- Send an idempotency key (a UUID per checkout attempt) so the backend ignores a repeated request
- Never rely on the frontend alone: the server must reject duplicates
```jsx
function PayButton({ onPay }) {
  const [loading, setLoading] = useState(false);
  const inFlight = useRef(false);

  async function handleClick() {
    if (inFlight.current) return; // second click ignored immediately
    inFlight.current = true;
    setLoading(true);
    try {
      await onPay({ idempotencyKey: crypto.randomUUID() });
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }

  return <button onClick={handleClick} disabled={loading}>{loading ? "Paying..." : "Pay"}</button>;
}
```
💬 Say it like this: "I disable the button and guard with a ref so a second click does nothing, and I send an idempotency key so even if two requests reach the server, the payment happens once."
---
### 🔹 37. Scroll or Resize Handler Makes the Page Laggy ⭐
> What they check: debounce vs throttle, and when you don't need either.
- Debounce → run once after the user stops (search input, window resize end, autosave)
- Throttle → run at most once every N ms while it keeps happening (scroll position, drag, analytics)
- Better tools first → IntersectionObserver for "is it visible", ResizeObserver for element size, CSS position: sticky instead of scroll math, requestAnimationFrame for visual updates
- Add { passive: true } to scroll/touch listeners so the browser can scroll without waiting
```js
function throttle(fn, wait) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= wait) {
      last = now;
      fn(...args);
    }
  };
}

window.addEventListener("scroll", throttle(updateProgressBar, 100), { passive: true });
```
💬 Say it like this: "If I only need to know when something becomes visible, I use IntersectionObserver instead of a scroll listener. If I really need scroll updates I throttle them, debounce is for 'after the user stops'."
---
### 🔹 38. User Logs Out in One Tab, Other Tabs Stay Logged In
> What they check: cross-tab communication in the browser.
- The storage event fires in other tabs when localStorage changes
- BroadcastChannel sends messages between tabs of the same origin
- On "logout" message: clear in-memory state and redirect to /login
```js
const channel = new BroadcastChannel("auth");

function logout() {
  // ...call the API, clear local state
  channel.postMessage({ type: "logout" });
}

channel.onmessage = (event) => {
  if (event.data.type === "logout") window.location.assign("/login");
};
```
- Also handy for syncing cart count, theme or "session expired" across tabs
---
### 🔹 39. Processing a Huge JSON / CSV Freezes the Screen ⭐
> What they check: the main thread, long tasks and Web Workers.
- JS runs on one main thread; a 2-second loop blocks clicks, scrolling and painting
- Move heavy work (parsing, filtering 100k rows, image processing) to a Web Worker
- Or split the work into chunks and yield between them (setTimeout / scheduler.yield())
- Stream big files instead of loading everything; paginate on the server when possible
```js
// worker.js
self.onmessage = (e) => {
  const rows = e.data.split("\n").map((line) => line.split(","));
  self.postMessage(rows.length);
};

// main.js
const worker = new Worker(new URL("./worker.js", import.meta.url));
worker.onmessage = (e) => console.log("rows:", e.data);
worker.postMessage(bigCsvText);
```
💬 Say it like this: "Anything over about 50ms blocks the UI, so I move heavy parsing into a Web Worker and keep the main thread free for interaction."
---
### 🔹 40. Uploading Large Files (500MB Video)
> What they check: progress, chunking, resume and validation.
- Validate type and size on the client first (still validate again on the server)
- Show progress (XMLHttpRequest upload.onprogress, or axios onUploadProgress; fetch has no upload progress)
- Upload in chunks (e.g. 5MB) so a network drop only retries one chunk and the upload can resume
- Upload directly to storage with a pre-signed URL (S3 / GCS) instead of through your API server
- Allow cancel (AbortController), and show clear error and retry states
```js
function upload(file, url, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = (e) => onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => (xhr.status < 300 ? resolve() : reject(new Error(xhr.statusText)));
    xhr.onerror = () => reject(new Error("Network error"));
    xhr.open("PUT", url);
    xhr.send(file);
  });
}
```
---
### 🔹 41. Dates Show the Wrong Day for Some Users ⭐
> What they check: time zones and date handling.
- Store and send dates in UTC (ISO 8601: "2026-12-20T06:30:00Z"); convert to local time only for display
- new Date("2026-12-20") is parsed as UTC midnight, so users west of UTC see the previous day; parse date-only values carefully
- Format with Intl.DateTimeFormat (or date-fns / dayjs), not by hand
- For "deadline at 6 PM IST" type rules, store the time zone explicitly
```js
const date = new Date("2026-12-20T06:30:00Z");
new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(date);
// "20 Dec 2026, 12:00 pm"
```
💬 Say it like this: "The backend stores UTC, the frontend converts to the user's time zone only when displaying, and I use Intl for formatting so locale and time zone are handled correctly."
---
### 🔹 42. "CORS Error" When Calling the API ⭐
> What they check: do you understand that CORS is enforced by the browser and fixed on the server.
- The browser blocks a response from another origin unless the server sends Access-Control-Allow-Origin (and allows the method/headers)
- Non-simple requests (JSON body, Authorization header, PUT/DELETE) send a preflight OPTIONS request first
- Fix on the server: allow the exact frontend origin, needed methods and headers; with cookies use credentials: "include" + Access-Control-Allow-Credentials and no "*" origin
- In development, use the dev server proxy (Vite server.proxy, Next.js rewrites) so calls are same-origin
- Postman works because CORS is a browser rule, not a server block
```js
// vite.config.js
export default {
  server: { proxy: { "/api": "http://localhost:8080" } },
};
```
---
### 🔹 43. Form Data Is Lost When the User Refreshes
> What they check: persistence choices and their trade-offs.
- Save a draft to localStorage / sessionStorage (debounced) and restore it on load; clear it after a successful submit
- Keep filters and search in the URL so refresh and sharing work
- Warn before leaving with unsaved changes (beforeunload, router blockers)
- Never store passwords or card numbers in storage
```js
useEffect(() => {
  const id = setTimeout(() => localStorage.setItem("draft:address", JSON.stringify(form)), 500);
  return () => clearTimeout(id);
}, [form]);
```
---
### 🔹 44. Images Make the Page Slow and Jumpy
> What they check: image performance and layout stability.
- Use modern formats (WebP/AVIF) and the right size per device (srcset/sizes, an image CDN)
- loading="lazy" for below-the-fold images; fetchpriority="high" and no lazy loading for the hero (LCP) image
- Always set width/height or aspect-ratio to avoid layout shift (CLS)
- Show a blurred placeholder or skeleton while loading; compress at build time
```html
<img src="shoe-800.webp" srcset="shoe-400.webp 400w, shoe-800.webp 800w"
     sizes="(max-width: 600px) 100vw, 50vw" width="800" height="600" loading="lazy" alt="Red running shoe" />
```
---
### 🔹 45. API Is Flaky: Requests Fail Randomly
> What they check: resilience patterns.
- Retry only safe requests (GET, or POST with an idempotency key) with exponential backoff: 1s, 2s, 4s, then give up
- Set timeouts (AbortController) so the UI doesn't hang forever
- Show a clear error with a Retry button; keep already loaded data visible
- Centralise this in one fetch wrapper or let React Query / RTK Query handle retries
```js
async function fetchWithRetry(url, retries = 3, delay = 1000) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.json();
  } catch (err) {
    if (retries === 0) throw err;
    await new Promise((r) => setTimeout(r, delay));
    return fetchWithRetry(url, retries - 1, delay * 2);
  }
}
```
---
### ✍️ Practice Task
- Implement debounce and throttle from memory and explain the difference with a real example.
- Add a BroadcastChannel logout sync to one of your projects.
