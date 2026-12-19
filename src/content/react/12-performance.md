## React Performance Optimization ⭐
Most React performance problems come from unnecessary re-renders, heavy calculations on every render, large bundles, and rendering huge lists. Measure first, then optimize.
---
### 🔹 Why Components Re-render
> A component re-renders when its own state changes, when its parent re-renders, or when a context it consumes changes. Re-rendering is usually cheap; it only becomes a problem for big trees or heavy work.
---
### 🔹 React.memo ⭐
> React.memo is a higher-order component that skips re-rendering a component when its props are the same as last time (shallow comparison).
```jsx
const ProductCard = React.memo(function ProductCard({ product, onAdd }) {
  return <div onClick={() => onAdd(product.id)}>{product.title}</div>;
});
```
---
### 🔹 useCallback ⭐
> useCallback returns the same function reference between renders unless its dependencies change. It matters when passing functions to memoized children or using them in effect dependencies.
```jsx
const handleAdd = useCallback((id) => {
  setCart((c) => [...c, id]);
}, []);
<ProductCard product={p} onAdd={handleAdd} />
```
---
### 🔹 useMemo ⭐
> useMemo caches the result of an expensive calculation and recalculates only when dependencies change. It also keeps object/array references stable.
```jsx
const filtered = useMemo(
  () => products.filter((p) => p.title.includes(query)),
  [products, query]
);
```
- Don't wrap everything: memoization has its own cost. Use it for expensive work or stable references.
---
### 🔹 Code Splitting with React.lazy & Suspense ⭐
> React.lazy loads a component only when it is first rendered, splitting it into a separate JavaScript chunk. Suspense shows a fallback while it loads. Route-level splitting gives the biggest win.
```jsx
const AdminPage = React.lazy(() => import("./pages/AdminPage"));

<Suspense fallback={<Spinner />}>
  <AdminPage />
</Suspense>
```
---
### 🔹 List Virtualization
> Virtualization (windowing) renders only the rows visible on screen instead of thousands of DOM nodes. Libraries: react-window, react-virtuoso, TanStack Virtual.
---
### 🔹 Keep State Close & Avoid Context Overuse
- Move state down to the component that needs it (less re-rendering above).
- Split large contexts, or memoize the context value with useMemo.
- Use selectors in Redux (useSelector returns only needed data).
---
### 🔹 Debounce Expensive Work
> Debounce search inputs and API calls, and throttle scroll/resize handlers (see the JavaScript Debounce & Throttle topic).
---
### 🔹 Other Techniques
- Stable keys in lists (never random keys)
- Lazy load images (loading="lazy") and use optimized formats (WebP/AVIF)
- Avoid creating new objects/functions in props of memoized children
- useTransition / useDeferredValue for heavy UI updates
- Bundle analysis (webpack-bundle-analyzer, vite visualizer), tree shaking
- Production build (development mode is slower)
- React Compiler (React 19) can add memoization automatically
---
### 🔹 Measuring Performance
- React DevTools Profiler → see which components rendered and how long
- "Highlight updates when components render" option in React DevTools
- Chrome DevTools Performance tab and Lighthouse
- Web Vitals: LCP, INP, CLS
---
### 🎯 Interview Questions
- How do you optimize a slow React app? (step by step) → Measure with the Profiler first; then keep state close to where it's used, memoize expensive work and stable props (React.memo, useMemo, useCallback), split code by route, virtualize long lists, debounce heavy inputs, and shrink the bundle.
- Difference between React.memo, useMemo and useCallback? → React.memo skips re-rendering a component with unchanged props; useMemo caches a value; useCallback caches a function reference.
- When does React.memo NOT help? → When the parent passes new objects, arrays or functions on every render, because the shallow comparison always sees "changed" props.
- What is code splitting? How do you do it in React? → Splitting the bundle into chunks loaded on demand, using React.lazy(() => import(...)) with Suspense.
- What is list virtualization? → Rendering only the visible rows of a long list (react-window, TanStack Virtual) to keep the DOM small.
- How do you find which component is slow? → React DevTools Profiler (render times and reasons), highlight updates, and the Chrome Performance tab.
### ✍️ Practice Task
- Render 5,000 products, profile it, then fix it with memo and virtualization.
- Lazy load an Admin route with React.lazy and Suspense.
