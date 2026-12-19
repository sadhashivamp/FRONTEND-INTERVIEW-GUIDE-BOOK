## Memory & Performance
JavaScript manages memory automatically, but leaks still happen when we keep references we no longer need. Knowing how the browser renders a page and how to make it load fast is a common senior-level interview topic.
---
### 🔹 Memory Lifecycle
> Every value goes through three steps: allocate (memory is reserved when we create it), use (read and write), and release (the garbage collector frees it when nothing can reach it anymore).
---
### 🔹 Stack vs Heap
> Primitive values and function call frames live on the stack, which is fast and fixed-size. Objects, arrays and functions live in the heap, a larger memory area; variables only hold a reference to them.
```js
let a = 10; // stack
let user = { name: "A" }; // object in heap, reference in stack
```
---
### 🔹 Garbage Collection (Mark-and-Sweep) ⭐
> JavaScript engines use the mark-and-sweep algorithm. Starting from roots (global object, current call stack), the collector marks every value it can reach. Anything not marked is unreachable and gets removed.
```js
let user = { name: "A" };
user = null; // the object is now unreachable → collected
```
---
### 🔹 Memory Leaks ⭐
> A memory leak is memory that is no longer needed but cannot be collected because something still references it. Over time the app gets slower and may crash.
Common causes:
- Accidental global variables (forgetting let/const in non-strict mode)
- Timers (setInterval) that are never cleared
- Event listeners that are never removed
- Detached DOM nodes still stored in variables
- Closures holding large data longer than needed
- Ever-growing caches or arrays
```js
// ❌ Leak in React: interval keeps running after unmount
useEffect(() => {
  const id = setInterval(fetchPrices, 1000);
}, []);

// ✅ Clean up
useEffect(() => {
  const id = setInterval(fetchPrices, 1000);
  return () => clearInterval(id);
}, []);
```
- Find leaks with Chrome DevTools → Memory → Heap snapshot, and compare snapshots.
---
### 🔹 Critical Rendering Path ⭐
> The steps the browser takes to turn HTML, CSS and JavaScript into pixels on the screen.
1. Parse HTML → build the DOM
1. Parse CSS → build the CSSOM
1. Combine DOM + CSSOM → Render Tree (only visible elements)
1. Layout (reflow) → calculate sizes and positions
1. Paint → fill in pixels
1. Composite → combine layers on the screen
- CSS is render-blocking and normal scripts are parser-blocking, so put CSS in the head and use defer for scripts.
---
### 🔹 Core Web Vitals
> Google's main metrics for real user experience.
| Metric | Measures | Good |
| LCP (Largest Contentful Paint) | Loading speed of main content | ≤ 2.5s |
| INP (Interaction to Next Paint) | Responsiveness to clicks/typing | ≤ 200ms |
| CLS (Cumulative Layout Shift) | Visual stability (no jumping) | ≤ 0.1 |
---
### 🔹 Performance Techniques ⭐
- Code splitting and lazy loading (dynamic import(), React.lazy)
- Lazy-load images (loading="lazy") and use modern formats (WebP/AVIF) with width/height set to avoid layout shift
- Debounce/throttle frequent events (search, scroll, resize)
- Memoize expensive work (useMemo, React.memo)
- Virtualize long lists (render only visible rows, e.g. react-window)
- Minify, compress (gzip/brotli) and tree-shake bundles
- Cache with HTTP headers, CDN and service workers
- Batch DOM reads and writes to avoid layout thrashing
- Move heavy computation to a Web Worker
- Preload key resources: <link rel="preload">, preconnect to API domains
---
### 🔹 Tree Shaking
> Tree shaking is when the bundler removes code that is exported but never imported. It works with ES Modules because their imports are static.
```js
import { debounce } from "lodash-es"; // ✅ only debounce is bundled
import _ from "lodash"; // ❌ the whole library is bundled
```
---
### 🔹 Measuring Performance
```js
performance.mark("start");
heavyTask();
performance.mark("end");
performance.measure("heavyTask", "start", "end");
console.log(performance.getEntriesByName("heavyTask")[0].duration, "ms");
```
- Use Chrome DevTools → Performance and Lighthouse for real profiling.
---
### 🎯 Interview Questions
- How does garbage collection work in JavaScript? → Mark-and-sweep: values unreachable from the roots are freed.
- What causes memory leaks in a frontend app? → Uncleared timers, unremoved listeners, detached DOM nodes, globals, growing caches.
- How do you find a memory leak? → DevTools Memory tab: take heap snapshots and compare them.
- Explain the critical rendering path. → DOM + CSSOM → render tree → layout → paint → composite.
- What are Core Web Vitals? → LCP (loading), INP (responsiveness), CLS (visual stability).
- How would you speed up a slow React page? → Code splitting, memoization, list virtualization, lazy images, smaller bundles, caching.
### ✍️ Practice Task
- Create an interval leak in a small React component, then fix it with a cleanup function.
- Run Lighthouse on your portfolio and fix the top two suggestions.
- Measure a slow function with performance.mark and performance.measure.
