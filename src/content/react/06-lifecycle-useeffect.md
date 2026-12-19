## Component Lifecycle & useEffect ⭐
Every component goes through mounting (added to the screen), updating (re-rendering) and unmounting (removed). useEffect is how function components run code at these moments.
---
### 🔹 Component Lifecycle
> The lifecycle is the series of phases a component goes through: Mounting (first render and added to the DOM), Updating (re-render because of state, props or context changes), and Unmounting (removed from the DOM).
---
### 🔹 Render Phase vs Commit Phase
> In the render phase React calls components and calculates what changed (must be pure, no side effects). In the commit phase React applies changes to the DOM, then runs effects.
---
### 🔹 Side Effect
> A side effect is anything that reaches outside the component's render logic: API calls, subscriptions, timers, manually changing the DOM, localStorage, logging.
---
### 🔹 useEffect ⭐
> useEffect runs side-effect code after React has rendered and painted the screen. Its dependency array controls when it runs, and it can return a cleanup function.
```jsx
useEffect(() => {
  // effect code
  return () => {
    // cleanup code (optional)
  };
}, [dependencies]);
```
---
### 🔹 Dependency Array ⭐
```jsx
useEffect(() => { console.log("every render"); }); // no array
useEffect(() => { console.log("only on mount"); }, []); // empty array
useEffect(() => { console.log("when id changes"); }, [id]); // with deps
```
- Include every state, prop or function used inside the effect (eslint react-hooks/exhaustive-deps helps).
- Objects and functions created during render are new every time, so the effect runs every render (memoize them).
---
### 🔹 Cleanup Function ⭐
> The cleanup function runs before the effect runs again and when the component unmounts. It prevents memory leaks and stale updates.
```jsx
useEffect(() => {
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);
  window.addEventListener("resize", onResize);
  return () => {
    clearInterval(id);
    window.removeEventListener("resize", onResize);
  };
}, []);
```
---
### 🔹 Fetching Data in useEffect
```jsx
useEffect(() => {
  let ignore = false;
  async function load() {
    const res = await fetch("/api/products/" + id);
    const data = await res.json();
    if (!ignore) setProduct(data); // avoid race condition
  }
  load();
  return () => {
    ignore = true;
  };
}, [id]);
```
- The effect callback itself can't be async, so define an async function inside it.
- In real apps prefer React Query / RTK Query / Next.js data fetching (see the Data Fetching topic).
---
### ⚖️ Class Lifecycle vs Hooks
| Class method | Hook equivalent |
| componentDidMount | useEffect(() => {}, []) |
| componentDidUpdate | useEffect(() => {}, [deps]) |
| componentWillUnmount | cleanup returned from useEffect |
| shouldComponentUpdate | React.memo |
| componentDidCatch | Error Boundary (class only) |
---
### 🔹 StrictMode Double Effect
> In development with StrictMode, React mounts, unmounts and mounts again, so effects run twice. This checks that cleanup works. It does not happen in production.
---
### 🔹 You Might Not Need an Effect
- Calculating values from props/state → compute during render (or useMemo)
- Handling a user click → put the logic in the event handler
- Resetting state when a prop changes → use a key on the component
---
### 🔹 Common Mistakes
- Infinite loop: setting state in an effect that depends on that same state
- Missing dependencies → stale values (stale closure)
- Forgetting cleanup for timers and listeners
---
### 🎯 Interview Questions
- Explain the component lifecycle in function components. → Mount: the component renders and effects run. Update: state/props/context change, it re-renders, old effect cleanups run, then effects with changed deps run. Unmount: all cleanups run.
- What does the useEffect dependency array do in each case? → No array: after every render. []: once after mount. [a, b]: after mount and whenever a or b change.
- When does the cleanup function run? → Before the effect runs again (when deps change) and when the component unmounts.
- Why does useEffect run twice in development? → StrictMode mounts, unmounts and remounts components to reveal effects without proper cleanup. It doesn't happen in production.
- How do you avoid race conditions when fetching in useEffect? → Ignore stale responses with a flag set in cleanup, or cancel the request with AbortController (or use React Query).
- Map class lifecycle methods to hooks. → componentDidMount → useEffect with []; componentDidUpdate → useEffect with deps; componentWillUnmount → the cleanup function; shouldComponentUpdate → React.memo.
### ✍️ Practice Task
- Build a timer that starts on mount and is cleaned up on unmount.
- Fetch product details by id and handle id changes correctly.
