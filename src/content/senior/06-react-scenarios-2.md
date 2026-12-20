## More React Scenarios
The React bugs and design questions that come up in almost every interview: effects running twice, stale values, lost state, prop drilling and protected routes.
---
### 🔹 46. useEffect Runs Twice in Development ⭐
> What they check: React StrictMode and effect cleanup.
- In development, StrictMode mounts, unmounts and mounts components again to expose effects without proper cleanup. It does not happen in production.
- Don't "fix" it by removing StrictMode or adding a ran-once ref; write effects that clean up
- Fetch in effects with an ignore flag or AbortController, or use a data library that dedupes requests
```jsx
useEffect(() => {
  const controller = new AbortController();
  fetch("/api/user", { signal: controller.signal })
    .then((r) => r.json())
    .then(setUser)
    .catch((e) => { if (e.name !== "AbortError") setError(e); });
  return () => controller.abort(); // the first (dev-only) run is cancelled
}, []);
```
💬 Say it like this: "That's StrictMode in development checking my cleanup. If the effect cleans up correctly, running twice is harmless, so I fix the cleanup instead of hiding the double run."
---
### 🔹 47. Counter in setInterval Is Stuck at 1 ⭐
> What they check: stale closures in hooks.
- The interval callback was created in the first render, so it always sees count = 0 and keeps setting 1
- Fix with a functional update, so React passes the latest value
- For other values, keep the latest in a ref or add them to the dependency array
```jsx
// ❌ stuck at 1
useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000);
  return () => clearInterval(id);
}, []);

// ✅ always uses the latest value
useEffect(() => {
  const id = setInterval(() => setCount((c) => c + 1), 1000);
  return () => clearInterval(id);
}, []);
```
---
### 🔹 48. Input Loses Focus / State Resets on Every Keystroke ⭐
> What they check: component identity and keys.
- Cause 1 → a component is defined inside another component, so every render creates a new component type and React remounts it
- Cause 2 → a changing key (key={Math.random()} or index in a reordering list) remounts the element
- Fix → define components at the top level of the module, use stable ids as keys
- Bonus → changing the key on purpose is the clean way to reset a form: <EditForm key={userId} />
```jsx
// ❌ Field is a new component type on every render → input remounts, focus is lost
function Form() {
  const [name, setName] = useState("");
  function Field() { return <input value={name} onChange={(e) => setName(e.target.value)} />; }
  return <Field />;
}

// ✅ define it outside and pass props
function Field({ value, onChange }) { return <input value={value} onChange={onChange} />; }
```
---
### 🔹 49. Props Passed Down 5 Levels (Prop Drilling)
> What they check: choosing the lightest fix.
- First try composition: pass the ready element as children so middle layers don't need the prop
- For data many components read and that changes rarely (user, theme, locale) → Context
- For frequently changing shared state → Zustand / Redux with selectors
- Server data → React Query / RTK Query, so any component can read it from the cache
```jsx
// Composition: Layout no longer needs to know about user
<Layout sidebar={<UserMenu user={user} />}>
  <Dashboard />
</Layout>
```
💬 Say it like this: "I don't jump straight to Redux. Often composition removes the drilling; Context fits rarely changing values, and a store with selectors fits busy shared state."
---
### 🔹 50. Dependent API Calls (User, Then Their Orders)
> What they check: sequencing requests without waterfalls everywhere.
- Fetch the second request only when the first value exists (enabled option in React Query, skip in RTK Query)
- Run independent requests in parallel (Promise.all / multiple queries)
- Better: ask the backend for one endpoint that returns both when it's always needed together
```jsx
const { data: user } = useQuery({ queryKey: ["user"], queryFn: getUser });
const { data: orders } = useQuery({
  queryKey: ["orders", user?.id],
  queryFn: () => getOrders(user.id),
  enabled: !!user, // waits for user
});
```
---
### 🔹 51. Protected Routes and Role-Based UI ⭐
> What they check: auth flow on the client and why the server still decides.
- Wrap private routes in a guard that shows a loader while auth is checked, redirects to /login when logged out (remember the return URL), and to /403 for missing roles
- Hide buttons the user can't use, but always enforce permissions on the API; hiding is UX, not security
- In Next.js, check in middleware and again in Server Components / Route Handlers
```jsx
function RequireAuth({ roles, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Spinner />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/403" replace />;
  return children;
}
```
---
### 🔹 52. Dark Mode Flashes White on Page Load
> What they check: theme persistence and avoiding a flash of the wrong theme.
- Reading the theme in useEffect is too late: the page paints with the default first
- Run a tiny inline script in head before the app loads to set data-theme from localStorage or prefers-color-scheme
- Drive all colors from CSS variables; set color-scheme so form controls match
```html
<script>
  const saved = localStorage.getItem("theme");
  const dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
</script>
```
---
### 🔹 53. Building a Global Toast / Notification System
> What they check: component API design and accessibility.
- A ToastProvider holds the list; a useToast() hook exposes toast.success / error so any component can call it
- Render toasts in a portal, stack them, auto-dismiss after a few seconds, pause on hover, allow manual close
- Use role="status" / aria-live="polite" (role="alert" for errors) so screen readers announce them
- Or use a proven library (sonner, react-hot-toast) unless you need something custom
---
### 🔹 54. Several Widgets on a Dashboard Fetch the Same Data
> What they check: request deduplication and caching.
- Without a cache, five widgets mean five identical requests
- React Query / RTK Query share one request per query key and cache the result for every component
- Set staleTime so data isn't refetched on every mount; refetch on window focus if freshness matters
- Prefetch on hover for pages the user is likely to open next
---
### 🔹 55. A Third-Party Widget (Chat, Map, Chart) Is Huge
> What they check: code splitting and lazy loading.
- Load it only when needed: React.lazy + Suspense, or dynamic import on click/visibility
- Show a lightweight placeholder (a static "Chat with us" button) and load the real widget on interaction
- Load third-party scripts with async/defer or next/script strategy="lazyOnload"
```jsx
const MapView = lazy(() => import("./MapView"));

<Suspense fallback={<MapSkeleton />}>
  {showMap && <MapView />}
</Suspense>
```
---
### ✍️ Practice Task
- Reproduce the stale interval bug and fix it with a functional update.
- Build a RequireAuth wrapper with roles and a return URL in a small router app.
