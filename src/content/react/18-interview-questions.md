## Top React Interview Questions
The most asked React questions for frontend interviews, from fresher to senior level, with short, clear answers. Say each answer out loud first, then tap Show answer to check.
---
### 🎯 Basics
- What is React? ⭐ → An open-source JavaScript library by Meta for building user interfaces from reusable components. It uses a declarative approach and a Virtual DOM to update the UI efficiently.
- What is the Virtual DOM? How does reconciliation work? ⭐ → A lightweight JavaScript copy of the UI. On every state change React builds a new virtual tree, diffs it against the previous one, and updates only the changed parts of the real DOM. That process is reconciliation.
- What is JSX? → HTML-like syntax inside JavaScript that compiles to React.createElement / jsx() calls returning plain objects. Browsers can't run it directly.
- Library vs framework: what is React? → A library: it handles the view layer only, and you choose routing, data and state tools. Next.js is a framework built on React.
- Why must component names start with a capital letter? → Lowercase JSX tags are treated as HTML elements; capitalised ones are treated as components.
- What are Fragments? → <>...</> or <React.Fragment> group children without adding an extra DOM node.
- What happens when state changes? ⭐ → React re-runs the component (render), diffs the new output with the old (reconciliation), applies only the differences to the DOM (commit), then runs effects.
- Does every re-render update the DOM? → No. React only changes the DOM where the new output is different; a re-render can produce no DOM changes at all.
---
### 🎯 Props, State & Rendering
- Props vs State? ⭐ → Props are read-only inputs passed from parent to child. State is data owned and managed inside a component that can change over time and causes re-renders.
- When does a component re-render? ⭐ → When its state changes, when its parent re-renders (even with the same props), or when a context it uses changes.
- Why are keys important in lists? ⭐ → Keys help React identify which items changed, were added or removed, so it reuses the right DOM nodes and keeps state with the right item. Keys must be stable and unique; using the array index causes bugs when the list is reordered or items are removed.
- Why shouldn't we mutate state directly? → React compares references to detect changes. Mutating keeps the same reference, so React may not re-render. Always create new objects/arrays (spread, map, filter).
- Is setState synchronous? → No. Updates are scheduled and batched, so the new value isn't available on the next line. Use the functional form setCount((c) => c + 1) when the new state depends on the old one.
- What is lifting state up? → Moving shared state to the closest common parent so sibling components can use and update the same data.
- What is prop drilling? How do you avoid it? → Passing props through many layers that don't use them. Avoid it with the Context API, Redux/Zustand, or component composition.
- What is derived state and why avoid storing it? → Values that can be computed from existing state/props (like a cart total). Compute them during render; storing them separately risks them getting out of sync.
- How do you reset a component's state? → Change its key; React treats it as a new component and creates fresh state.
- Controlled vs uncontrolled components? ⭐ → Controlled: form values live in React state and update through onChange. Uncontrolled: the DOM keeps the value and you read it with a ref or FormData.
---
### 🎯 Hooks
- What are the Rules of Hooks? ⭐ → Call hooks only at the top level (not inside loops, conditions or nested functions), and only from React function components or custom hooks, because React tracks hooks by call order.
- Explain the useEffect dependency array. ⭐ → No array: runs after every render. []: runs once after mount. [a, b]: runs when a or b change. The cleanup function runs before the next effect and on unmount.
- useEffect vs useLayoutEffect? → useEffect runs after the browser paints. useLayoutEffect runs synchronously after DOM changes but before paint; use it only to measure layout and avoid flicker.
- useMemo vs useCallback vs React.memo? ⭐ → useMemo caches a calculated value, useCallback caches a function reference, and React.memo skips re-rendering a component when its props haven't changed.
- useRef vs useState? → Both persist across renders, but updating state re-renders while changing ref.current doesn't. Use refs for DOM nodes, timer IDs and values not shown in the UI.
- When would you use useReducer? → When state has many related fields or many types of updates, or the next state depends on the previous state in complex ways.
- What is a custom hook? → A function starting with use that calls other hooks to share reusable stateful logic between components; each component gets its own state.
- What is a stale closure? → A callback that captured state from an old render and keeps using that old value, like a setInterval created with [] deps. Fix it with the functional updater, correct dependencies, or a ref.
- What is StrictMode? Why do effects run twice in development? → A development tool that helps find bugs. It mounts, unmounts and mounts components again to check that effects clean up correctly. It doesn't happen in production.
- How do you avoid race conditions when fetching in useEffect? → Ignore stale responses with a flag set in the cleanup, or cancel with AbortController; or use React Query, which handles it for you.
---
### 🎯 Context, Routing & Data
- What is the Context API? → A built-in way to share values (theme, user, locale) across the tree without prop drilling: createContext, a Provider, and useContext.
- Context vs Redux? → Context suits rarely changing values; Redux Toolkit (or Zustand) suits large, frequently changing state that needs selectors, middleware and DevTools.
- How do you create a protected route? → A wrapper that checks auth and returns <Navigate to="/login" replace /> when the user isn't allowed, otherwise renders the page.
- What is client-side routing? → Changing the URL with the History API and rendering the matching component without a full page reload.
- Why use React Query instead of useEffect for data? → It provides caching, deduplication, background refetching, retries and loading/error states, and avoids race conditions.
- What is the difference between client state and server state? → Client state is owned by the UI (modals, inputs). Server state is a cached copy of server data that can go stale and needs refetching.
---
### 🎯 Performance & Patterns
- How do you optimize a slow React app? ⭐ → Measure with the React Profiler, then keep state close to where it's used, memoize expensive work and props, split code by route, virtualize long lists and debounce heavy inputs.
- What is code splitting / lazy loading? → Splitting the bundle into chunks loaded only when needed, using React.lazy with dynamic import() and Suspense.
- When doesn't React.memo help? → When the parent passes new objects, arrays or inline functions on every render, so the shallow prop comparison always fails.
- What are Error Boundaries? → Class components (getDerivedStateFromError / componentDidCatch) that catch errors in their child tree during rendering and show a fallback UI. They don't catch errors in event handlers or async code.
- What is a Portal? → createPortal renders children into a different DOM node (like document.body), used for modals and tooltips, while keeping React events and context.
- Does React.memo prevent re-renders caused by context? → No. A component that reads a changed context always re-renders, memo or not.
- Why shouldn't you define a component inside another component? → It becomes a new component type on every render, so React remounts it and its state and focus are lost.
- What is a Higher-Order Component? → A function that takes a component and returns a new component with extra behaviour, like withAuth(Page). Custom hooks have replaced most HOCs.
---
### 🎯 Modern React
- What is hydration? → Attaching React's event handlers and state to HTML that was rendered on the server, instead of building the page from scratch.
- What causes a hydration mismatch? → The first client render differs from the server HTML, usually from dates, random values or browser-only APIs used during render. Move them into useEffect.
- How would you structure a large React app? → Feature-based folders (each feature owns its components, hooks, API and state) plus a shared folder for generic UI and utilities.
- Are VITE_ or NEXT_PUBLIC_ env variables secret? → No. They're bundled into the browser code, so secrets must stay on the server.
- What are React Server Components? → Components that run only on the server (the default in the Next.js App Router). They can fetch data directly and send no JavaScript to the browser. Client components need "use client" to use state and effects.
- What is concurrent rendering? → React's ability to prepare renders in the background and interrupt them, so urgent updates like typing stay responsive.
- What is automatic batching? → Since React 18, multiple state updates are grouped into one re-render everywhere, including promises and timeouts.
- useTransition vs useDeferredValue? → useTransition marks a state update you trigger as non-urgent; useDeferredValue gives a lagging copy of a value you receive.
- What's new in React 19? → Actions with useActionState and useFormStatus, useOptimistic, the use() API, ref as a normal prop, stable Server Components and Server Actions, and the React Compiler.
---
### ✍️ Practice Task
- Answer every question out loud without looking.
- Build a small app (Todo or Cart) that uses state, effects, context, memo and a custom hook.
- Pick five questions and explain them with a code example, as you would in a live interview.
