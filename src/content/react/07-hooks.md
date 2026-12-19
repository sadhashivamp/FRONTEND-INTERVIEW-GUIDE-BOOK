## React Hooks ⭐
Hooks are special functions that let function components use React features like state, side effects, refs and context. This topic covers the core hooks besides useState and useEffect (which have their own topics).
---
### 🔹 Hooks
> Hooks are functions (starting with use) that let us "hook into" React state and lifecycle features from function components, without writing classes. They were added in React 16.8.
---
### 🔹 Rules of Hooks ⭐
> 1) Call hooks only at the top level, never inside loops, conditions or nested functions. 2) Call hooks only from React function components or custom hooks. React relies on the call order to match each hook with its stored state.
---
### 🔹 useRef ⭐
> useRef returns a mutable object { current } that stays the same across renders. Changing ref.current does NOT cause a re-render. It is used to access DOM elements and to store values like timer IDs or previous values.
```jsx
const inputRef = useRef(null);
useEffect(() => inputRef.current.focus(), []);
<input ref={inputRef} />

const timerRef = useRef(null);
timerRef.current = setInterval(tick, 1000);
clearInterval(timerRef.current);
```
---
### ⚖️ useRef vs useState
| | useState | useRef |
| Re-render on change | ✅ Yes | ❌ No |
| Value persists | ✅ | ✅ |
| Use for | UI data | DOM refs, timers, previous values |
---
### 🔹 useMemo ⭐
> useMemo memoizes (caches) the result of a calculation and recomputes it only when its dependencies change.
```jsx
const total = useMemo(
  () => cart.reduce((sum, i) => sum + i.price * i.qty, 0),
  [cart]
);
```
---
### 🔹 useCallback ⭐
> useCallback memoizes a function so the same function reference is kept between renders until dependencies change. useCallback(fn, deps) is the same as useMemo(() => fn, deps).
```jsx
const handleDelete = useCallback((id) => {
  setItems((items) => items.filter((i) => i.id !== id));
}, []);
```
---
### 🔹 useReducer ⭐
> useReducer manages complex state with a reducer function (state, action) => newState. It is better than useState when the next state depends on the previous one in many ways, or when there are many related values.
```jsx
function cartReducer(state, action) {
  switch (action.type) {
    case "add":
      return { ...state, items: [...state.items, action.payload] };
    case "remove":
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };
    case "clear":
      return { ...state, items: [] };
    default:
      return state;
  }
}
const [state, dispatch] = useReducer(cartReducer, { items: [] });
dispatch({ type: "add", payload: product });
```
---
### 🔹 Stale Closures ⭐
> Every render creates new functions that "remember" the state values from that render. A callback created once (in an effect with [] deps or a setInterval) keeps seeing the old value forever. Fix it with the functional updater, by adding the value to the deps, or by reading it from a ref.
```jsx
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1); // ❌ count is always 0 here → stuck at 1
  }, 1000);
  return () => clearInterval(id);
}, []);

useEffect(() => {
  const id = setInterval(() => {
    setCount((c) => c + 1); // ✅ always uses the latest value
  }, 1000);
  return () => clearInterval(id);
}, []);
```
---
### 🔹 useContext
> useContext reads the current value of a context from the nearest Provider above (see the Context API topic).
---
### 🔹 useLayoutEffect
> useLayoutEffect works like useEffect but runs synchronously after DOM updates and before the browser paints. Use it only to measure layout (size/position) and avoid visual flicker.
---
### 🔹 useId, useTransition, useDeferredValue
> useId creates stable unique IDs (for label/input). useTransition and useDeferredValue mark updates as non-urgent (see the React 18 & 19 topic).
---
### 🔹 useImperativeHandle
> Customizes what a parent can access through a ref (see the Advanced Patterns topic).
---
### 🎯 Interview Questions
- What are hooks? Why were they introduced? → Functions that let function components use state, effects, context and refs. They replaced classes for reusing stateful logic without HOCs/render props and made code simpler.
- What are the Rules of Hooks and why do they exist? → Only call hooks at the top level and only from components or custom hooks, because React matches hooks to their state by call order.
- Difference between useRef and useState? → Updating state re-renders the component; changing ref.current does not. Both keep their value between renders.
- Difference between useMemo and useCallback? → useMemo caches a computed value; useCallback caches a function reference.
- When would you choose useReducer over useState? → When state has many related fields or many kinds of updates, or the next state depends on the previous one in complex ways.
- Difference between useEffect and useLayoutEffect? → useEffect runs after the browser paints; useLayoutEffect runs before paint, so use it only for layout measurements that must not flicker.
- What is a stale closure in React? → A callback that captured state from an old render and keeps using that old value; fix with the functional updater, correct deps, or a ref.
### ✍️ Practice Task
- Build a stopwatch using useRef for the interval ID.
- Rewrite a cart with useReducer (add, remove, clear, change quantity).
- Reproduce the stale closure counter bug, then fix it.
