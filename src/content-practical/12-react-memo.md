---
id: memo-slow-list
title: React.memo and useCallback in a real feature: a slow product list
tech: react
topic: react-performance-optimization
minutes: 7
summary: Typing in a search box re-renders a heavy list on every key. Find out why, and fix it with memo, useCallback and useMemo.
---
## Where you see it
A dashboard with a big table and a filter box: every key you type feels laggy. The parent re-renders, and by default **all its children re-render too**, even if their props didn't change.
- Large tables and lists
- Charts next to inputs
- Expensive components inside forms

## Understand the flow
```flow
User types in the search box | setQuery runs :: The parent's state changes.
Parent re-renders | the whole component runs again :: Every child element is created again.
!warn List re-renders too | even though its items didn't change :: By default React re-renders children when the parent renders. If the list is heavy, typing lags.
Wrap List in React.memo | compare props first :: memo skips the render when every prop is the same (shallow compare with Object.is).
!warn Still re-renders! | onSelect is a new function every render :: Functions and objects created during render get a new reference each time, so memo sees a "changed" prop.
?Are all props stable? :: Use useCallback for functions and useMemo for computed arrays and objects passed as props.
YES: List skips the render | typing is smooth || NO: memo does nothing | find the prop that changes
```

## Build it step by step
### Step 1: Memoize the heavy child
```jsx
const ProductList = React.memo(function ProductList({ items, onSelect }) {
  /* expensive rendering */
});
```
### Step 2: Keep function props stable
```jsx
const handleSelect = useCallback((id) => setSelected(id), []);
```
### Step 3: Keep computed props stable
```jsx
const visible = useMemo(() => products.filter((p) => p.inStock), [products]);
```

## Try it
```jsx
const PRODUCTS = Array.from({ length: 300 }, (_, i) => ({ id: i, name: `Product ${i}` }));

function slow() {
  const end = performance.now() + 30; // pretend each render is heavy (30 ms)
  while (performance.now() < end) {}
}

const ProductList = memo(function ProductList({ items, onSelect }) {
  slow();
  console.log("ProductList rendered");
  return (
    <ul style={{ height: 150, overflow: "auto" }}>
      {items.slice(0, 50).map((p) => (
        <li key={p.id} onClick={() => onSelect(p.id)}>{p.name}</li>
      ))}
    </ul>
  );
});

export default function Dashboard() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [stable, setStable] = useState(true);

  const stableSelect = useCallback((id) => setSelected(id), []);
  const onSelect = stable ? stableSelect : (id) => setSelected(id); // new function every render when unstable

  return (
    <div>
      <label>
        <input type="checkbox" checked={stable} onChange={(e) => setStable(e.target.checked)} /> use useCallback
      </label>
      <p>Type below and watch the console. With useCallback on, the list doesn't re-render.</p>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type fast here" />
      <p>Selected: {selected ?? "none"}</p>
      <ProductList items={PRODUCTS} onSelect={onSelect} />
    </div>
  );
}
```

## Common mistakes
- Wrapping everything in memo/useCallback "just in case". It adds work and noise. Measure with the React Profiler first.
- Using memo but passing a new object, array or inline function as a prop, which defeats it.
- Forgetting that context changes re-render memoized consumers anyway.
- Fixing a slow list with memo when the real fix is virtualization (render only visible rows) or moving state down.

## Explain it in an interview
> A component re-renders when its state changes or its parent re-renders. React.memo skips a child's render if its props are shallowly equal, but functions and objects created during render are new each time, so I stabilise them with useCallback and useMemo. I only do this for components that are measurably slow, and I also consider moving state closer to where it's used or virtualising long lists.
