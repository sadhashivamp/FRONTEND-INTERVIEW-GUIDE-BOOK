## React Scenario Questions
Real problems from React apps and how a senior engineer reasons about them: measure first, then fix the actual cause.
---
### 🔹 15. Too Many Re-renders / Page Feels Slow ⭐
> What they check: measure first, then optimise.
1. Measure → React DevTools Profiler ("Highlight updates"), why-did-you-render, Chrome Performance tab
1. Common causes → parent state change re-renders all children, new object/array/function props every render, Context value changing too often, state kept too high
1. Fixes → move state down or lift content up (pass children as props); React.memo for heavy children with useCallback/useMemo for their props; split Context (state vs dispatch) or use Zustand/Redux selectors; stable keys in lists (never index for dynamic lists); the React Compiler auto-memoizes; useTransition / useDeferredValue for heavy updates
💬 Say it like this: "I'd profile with React DevTools first. Usually it's state too high or unstable props. I move state down, memoize the expensive child with stable props, and split Context so only real consumers re-render."
---
### 🔹 16. Search Box Calls the API on Every Keystroke ⭐
> What they check: debounce, cancelling requests and race conditions.
```jsx
function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id); // reset the timer on every key
  }, [value, delay]);
  return debounced;
}

const debouncedQuery = useDebounce(query);
useEffect(() => {
  if (!debouncedQuery) return;
  const controller = new AbortController();
  fetch("/api/search?q=" + encodeURIComponent(debouncedQuery), { signal: controller.signal })
    .then((r) => r.json())
    .then(setResults)
    .catch((e) => { if (e.name !== "AbortError") setError(e); });
  return () => controller.abort(); // cancel the old request
}, [debouncedQuery]);
```
- Also → minimum 2–3 characters, cache results (React Query with queryKey: ["search", q]), loading and empty states, keep the query in the URL
---
### 🔹 17. Old API Response Overwrites the New One
> What they check: understanding async code and effects (race conditions).
- Example → the user switches tab A → B quickly; A's response arrives later and shows the wrong data
- Fixes → AbortController in the effect cleanup, an ignore flag in the cleanup, or React Query / RTK Query (handled automatically by query key)
```jsx
useEffect(() => {
  let ignore = false;
  getUser(id).then((data) => { if (!ignore) setUser(data); });
  return () => { ignore = true; };
}, [id]);
```
---
### 🔹 18. Render 10,000+ Rows Smoothly ⭐
> What they check: virtualization and pagination.
- Pagination / infinite scroll → IntersectionObserver + cursor-based API
- Virtualization → render only visible rows: TanStack Virtual, react-window, AG Grid / MUI DataGrid built-in
- Memoize rows, stable keys, no heavy inline calculations
- Heavy sorting/filtering → server side or a Web Worker
- CSS content-visibility: auto for long static content
💬 Say it like this: "I'd never render 10k DOM nodes. Server-side pagination if possible; if the user needs scrolling, virtualize with TanStack Virtual so only about 30 rows exist in the DOM."
---
### 🔹 19. Large Form Is Slow and Messy
> What they check: form architecture.
- React Hook Form (uncontrolled inputs, fewer re-renders) + a Zod schema (one schema for TS types and validation, shareable with the backend)
- Split into steps/sections (multi-step wizard), save drafts to localStorage, validate on blur, show errors with aria-describedby, disable submit while submitting, prevent double submit, map server errors to fields
---
### 🔹 20. Memory Leaks / App Gets Slower Over Time
> What they check: cleanup discipline.
- Causes → event listeners not removed, intervals not cleared, subscriptions/WebSockets not closed, setState after unmount, large data kept in global stores or closures, detached DOM nodes
- Fix → always return a cleanup from useEffect; abort fetches; unsubscribe; compare heap snapshots in Chrome DevTools → Memory to find growth
```jsx
useEffect(() => {
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}, []);
```
---
### 🔹 21. Blank White Screen When One Widget Crashes
> What they check: error handling strategy.
- Wrap routes and risky widgets in Error Boundaries (or react-error-boundary) to show a fallback with a retry button instead of crashing the whole app; log to Sentry in onError
- Error boundaries don't catch event handlers, async code or SSR errors → use try/catch plus global window.onerror / unhandledrejection
- Handle API errors centrally (axios interceptor / RTK Query baseQuery) with user-friendly messages
---
### ✍️ Practice Task
- Build the debounced search with AbortController and test it on a throttled network.
- Profile one slow page in your project with the React DevTools Profiler and write down the cause.
