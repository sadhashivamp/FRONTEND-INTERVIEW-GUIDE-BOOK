## Custom Hooks ⭐
Custom hooks let us pull reusable logic out of components. Many interviews ask you to write one live (useFetch, useDebounce, useLocalStorage).
---
### 🔹 Custom Hook
> A custom hook is a JavaScript function whose name starts with use and that calls other hooks inside it. It lets components share stateful logic, while each component that uses it gets its own independent state.
---
### 🔹 Rules
- Name must start with use (so React can check the Rules of Hooks)
- Call hooks only at the top level of the custom hook
- Return whatever is useful: a value, an array, or an object
- Sharing a hook shares logic, NOT state
---
### 🔹 useToggle
```jsx
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue((v) => !v), []);
  return [value, toggle];
}
const [isOpen, toggleOpen] = useToggle();
```
---
### 🔹 useFetch ⭐
```jsx
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(setData)
      .catch((err) => {
        if (err.name !== "AbortError") setError(err);
      })
      .finally(() => setLoading(false));
    return () => controller.abort(); // cleanup on url change/unmount
  }, [url]);

  return { data, loading, error };
}

const { data: products, loading } = useFetch("/api/products");
```
---
### 🔹 useDebounce ⭐
```jsx
function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

const debouncedQuery = useDebounce(query, 400);
useEffect(() => {
  if (debouncedQuery) search(debouncedQuery);
}, [debouncedQuery]);
```
---
### 🔹 useLocalStorage
```jsx
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}
```
---
### 🔹 usePrevious
```jsx
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
```
---
### 🔹 useOnClickOutside
```jsx
function useOnClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler(e);
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
}
```
---
### 🔹 Custom Hooks vs Utility Functions
> A normal utility function cannot use hooks or hold state between renders. Use a custom hook when the logic needs state, effects, refs or context; use a plain function for pure calculations.
---
### 🎯 Interview Questions
- What is a custom hook? Why start the name with use? → A function that uses other hooks to share stateful logic. The use prefix lets React and the linter enforce the Rules of Hooks inside it.
- Do two components using the same hook share state? → No. Each call creates its own independent state; only the logic is shared.
- Write useFetch with loading, error and cleanup. → Keep data, loading and error in state, fetch inside useEffect on [url], check res.ok, and abort with AbortController in the cleanup.
- Write useDebounce. → Store a debounced copy in state, set it in a setTimeout inside useEffect on [value, delay], and clear the timeout in the cleanup.
- Difference between a custom hook and a utility function? → A custom hook can use state, effects and context and keeps data between renders; a utility function is a plain function with no React features.
### ✍️ Practice Task
- Write useFetch, useDebounce and useLocalStorage from memory.
- Use useDebounce + useFetch to build a product search.
