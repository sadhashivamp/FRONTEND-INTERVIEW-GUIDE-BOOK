## How React Renders (Under the Hood)
Knowing exactly what happens when state changes explains most performance questions and "why did this re-render?" bugs. Senior interviews often go this deep.
---
### 🔹 Trigger → Render → Commit ⭐
> Every screen update has three steps. Trigger: a state update (or the first mount) schedules work. Render: React calls your components to get the new JSX and diffs it with the previous tree; this is pure calculation. Commit: React applies only the differences to the real DOM, then runs layout effects, the browser paints, and then useEffect runs.
```text
setState → render (call components, diff) → commit (update DOM) → paint → useEffect
```
---
### 🔹 Re-render ≠ DOM Update ⭐
> A re-render means React called your component function again. If the resulting JSX is the same, React changes nothing in the DOM. Re-renders are usually cheap; slow apps come from many heavy re-renders, not from React touching the DOM.
---
### 🔹 Same State Value Skips the Render
> React compares the new state with the old one using Object.is. If they are the same (same primitive value or same object reference), React skips re-rendering that component and its children. This is also why mutating an object and setting it again does nothing.
```jsx
const [count, setCount] = useState(0);
setCount(0); // same value → no re-render

const [user, setUser] = useState({ name: "A" });
user.name = "B";
setUser(user); // same reference → no re-render ❌
setUser({ ...user, name: "B" }); // new object → re-render ✅
```
---
### 🔹 A Parent Render Re-renders All Children
> When a component re-renders, React re-renders every component it renders, whether or not their props changed. React.memo is the opt-out: a memoized child is skipped when its props are shallow-equal.
---
### 🔹 The children Trick ⭐
> Elements passed in as children (or any prop) were created by the parent's parent, so when the component holding the state re-renders, those elements are the same objects and React skips them. Moving state into a wrapper that receives children is a free optimization, no memo needed.
```jsx
// ❌ Expensive re-renders on every click
function Page() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      <ExpensiveTree />
    </div>
  );
}

// ✅ Only Toggler re-renders; ExpensiveTree is passed in as children
function Toggler({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      {children}
    </div>
  );
}
<Toggler>
  <ExpensiveTree />
</Toggler>
```
---
### 🔹 Context Ignores memo
> A component that reads a context with useContext re-renders whenever that context's value changes, even if it is wrapped in React.memo. Memoized components that don't read the context are still skipped.
---
### 🔹 State Lives in the Tree, Not in the Component
> React stores state by position in the component tree. The same component at the same position keeps its state across renders; a different component type at that position, or a different key, starts fresh. Never define a component inside another component, because it becomes a new type on every render and loses its state.
```jsx
function Parent() {
  // ❌ new Input type every render → input loses focus and text
  const Input = () => <input />;
  return <Input />;
}
```
---
### 🔹 Batching ⭐
> React groups state updates made in the same event (and, since React 18, in timeouts and promises) into one render. Use flushSync from react-dom only in rare cases where the DOM must update immediately.
---
### 🔹 CSR, SSR & Hydration ⭐
> In client-side rendering (CSR) the browser gets an empty div and JavaScript builds the page. In server-side rendering (SSR) the server sends ready HTML so content shows fast, then React hydrates it: it attaches event handlers and state to the existing HTML instead of re-creating it.
```jsx
// Client entry for a server-rendered page
import { hydrateRoot } from "react-dom/client";
hydrateRoot(document.getElementById("root"), <App />);
```
---
### 🔹 Hydration Mismatch
> A hydration mismatch happens when the first client render produces different HTML than the server did, for example using Date.now(), Math.random(), window or localStorage during render. Move browser-only values into useEffect, or render them only on the client.
```jsx
// ❌ different on server and client
<p>{new Date().toLocaleTimeString()}</p>

// ✅ fill in after mount
const [time, setTime] = useState(null);
useEffect(() => setTime(new Date().toLocaleTimeString()), []);
<p>{time ?? "…"}</p>
```
---
### ⚖️ Why Did It Re-render?
| Cause | Skipped when |
| Its own state changed | New value is Object.is equal to the old one |
| Parent re-rendered | Wrapped in React.memo and props are shallow-equal |
| Context it reads changed | Never (memo doesn't help) |
| Key changed | Never (it remounts with fresh state) |
---
### 🎯 Interview Questions
- What are the render and commit phases? → Render: React calls components and diffs the result (pure, no DOM changes). Commit: React applies the changes to the DOM and runs effects.
- Does a re-render always update the DOM? → No. React only touches the DOM where the new output differs from the old one.
- Why doesn't setting state to the same value re-render? → React compares old and new state with Object.is and bails out when they're equal.
- Why does a child re-render when its props didn't change? → By default, every child re-renders when its parent re-renders; React.memo opts out.
- How can children help performance? → Elements passed as children are created by an outer component, so they're skipped when the inner stateful component re-renders.
- Does React.memo stop re-renders caused by context? → No. A component that reads a changed context always re-renders.
- Why shouldn't you define a component inside another component? → It becomes a new component type on every render, so React unmounts it and its state (and input focus) is lost.
- What is hydration? What causes hydration mismatches? → Attaching React to server-rendered HTML instead of rebuilding it. Mismatches come from rendering different output on the client, like dates, random values or browser-only APIs during render.
### ✍️ Practice Task
- Turn on "Highlight updates" in React DevTools and find components that re-render without need.
- Refactor one page with the children trick and compare the Profiler before and after.
- Reproduce a hydration-style mismatch with Date.now() and fix it with useEffect.
