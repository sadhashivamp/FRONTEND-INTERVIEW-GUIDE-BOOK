## Tricky React Questions
"What will this show?" questions test how well you really understand renders, state updates and effects. Predict the result, then check the answer. Every answer here was run in React 18 and verified.
---
### ❓ 1. Three setState Calls ⭐
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => { setCount(count + 1); setCount(count + 1); setCount(count + 1); }}>
      {count}
    </button>
  );
}
// What does the button show after one click?
// Output: 1
```
> All three calls read count from the same render (0), so each one sets 1. The updates are batched into a single re-render.
---
### ❓ 2. Functional Updates
```jsx
setCount((c) => c + 1);
setCount((c) => c + 1);
setCount((c) => c + 1);
// Starting from 0, what is count after one click?
// Output: 3
```
> The updater function receives the latest pending value each time, so the updates build on each other: 0 → 1 → 2 → 3.
---
### ❓ 3. Logging Right After setState ⭐
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    console.log(count);
  };
  return <button onClick={handleClick}>{count}</button>;
}
// Output: logs 0, screen shows 1
```
> setState doesn't change the variable in the current render. count is a constant snapshot for this render; the new value appears in the next render.
---
### ❓ 4. Render and Effect Order of Parent and Child ⭐
```jsx
function Child() {
  console.log("render Child");
  useEffect(() => { console.log("effect Child"); }, []);
  return null;
}
function Parent() {
  console.log("render Parent");
  useEffect(() => { console.log("effect Parent"); }, []);
  return <Child />;
}
// Output: render Parent, render Child, effect Child, effect Parent
```
> Rendering goes top-down (parent first). Effects run bottom-up after commit: children's effects run before their parent's, because the parent is only "done" when its children are.
---
### ❓ 5. Cleanup Order
```jsx
function Demo() {
  const [n, setN] = useState(0);
  useEffect(() => {
    console.log("effect " + n);
    return () => console.log("cleanup " + n);
  }, [n]);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}
// Logs on mount, then after one click?
// Output: effect 0, then cleanup 0, effect 1
```
> When a dependency changes, React first runs the previous effect's cleanup (which still sees the old n = 0), then runs the new effect with n = 1.
---
### ❓ 6. setInterval Stuck at 1 ⭐
```jsx
function Timer() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setCount(count + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <p>{count}</p>;
}
// What does it show after 5 seconds?
// Output: 1
```
> Stale closure: the interval callback was created in the first render, where count is 0, so it keeps setting 0 + 1 = 1. Fix with setCount((c) => c + 1).
---
### ❓ 7. React.memo with an Inline Object
```jsx
function Kid() { console.log("Kid"); return null; }
const MemoKid = memo(function MemoKid({ style }) { console.log("MemoKid"); return null; });

function Parent() {
  const [n, setN] = useState(0);
  return (
    <>
      <button onClick={() => setN(n + 1)}>{n}</button>
      <Kid />
      <MemoKid style={{ color: "red" }} />
    </>
  );
}
// What logs when the button is clicked?
// Output: Kid, MemoKid
```
> Kid re-renders because its parent re-rendered. MemoKid also re-renders: { color: "red" } is a new object every render, so memo's shallow comparison sees a changed prop. Move the object outside or wrap it in useMemo.
---
### ❓ 8. && With an Empty Array
```jsx
function List() {
  const items = [];
  return <div>{items.length && <ul>...</ul>}</div>;
}
// Output: 0
```
> items.length is 0, which is falsy, so && returns 0 itself, and React renders numbers. Use items.length > 0 &&.
---
### ❓ 9. Updating a Ref
```jsx
function Clicks() {
  const clicks = useRef(0);
  return <button onClick={() => { clicks.current++; }}>{clicks.current}</button>;
}
// What does the button show after two clicks?
// Output: 0
```
> Changing ref.current doesn't trigger a re-render, so the screen keeps showing the old value (the ref itself is 2). Use state for values shown in the UI.
---
### ❓ 10. useEffect vs useLayoutEffect Order
```jsx
function Demo() {
  console.log("render");
  useEffect(() => { console.log("effect"); });
  useLayoutEffect(() => { console.log("layout effect"); });
  return null;
}
// Output: render, layout effect, effect
```
> useLayoutEffect runs synchronously after the DOM is updated and before paint; useEffect runs after paint. Their order in the code doesn't matter.
---
### ❓ 11. StrictMode in Development
```jsx
<StrictMode>
  <Demo />
</StrictMode>

function Demo() {
  useEffect(() => {
    console.log("mount");
    return () => console.log("unmount");
  }, []);
  return null;
}
// Output: mount, unmount, mount (development only)
```
> StrictMode deliberately mounts, unmounts and remounts components in development to check that effects clean up properly. In production you only see "mount".
---
### ❓ 12. Mutating State ⭐
```jsx
function Items() {
  const [items, setItems] = useState(["a"]);
  return (
    <button onClick={() => { items.push("b"); setItems(items); }}>
      {items.length}
    </button>
  );
}
// What does the button show after one click?
// Output: 1
```
> push changes the same array, and setItems receives the same reference, so React sees no change and skips the re-render. The UI stays at 1 even though the array has 2 items. Use setItems([...items, "b"]).
---
### ❓ 13. State After await
```jsx
const handleClick = async () => {
  setCount((c) => c + 1);
  await Promise.resolve();
  console.log(count);
};
// Starting from 0, what is logged?
// Output: 0
```
> The handler is a closure over this render's count (0). Waiting doesn't change that variable; the new value only exists in the next render.
---
### ❓ 14. Batching Inside setTimeout (React 18)
```jsx
function Demo() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  console.log("render");
  return <button onClick={() => setTimeout(() => { setA(1); setB(1); }, 0)}>{a}{b}</button>;
}
// How many re-renders after one click?
// Output: 1
```
> Since React 18, automatic batching groups updates everywhere, including timeouts and promises. In React 17 this would have caused 2 re-renders.
---
### ✍️ Practice Task
- Predict each answer before tapping Show answer, then run the code in a Vite sandbox.
- For every one you got wrong, reread the matching topic (Props & State, Hooks, or Lifecycle & useEffect).
- Write two new questions of your own about re-renders.
