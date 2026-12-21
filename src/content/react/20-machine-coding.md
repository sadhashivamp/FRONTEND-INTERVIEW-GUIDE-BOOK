## Machine Coding: Classic Problems
In the machine coding round you build a small working component in 30–60 minutes. Interviewers look for clean state, correct updates, edge cases and accessibility, not fancy styling. Try each task first, then compare with the solution.
---
### ❓ 1. Todo List ⭐
```jsx
// Build a todo list:
// - add a todo with an input + button (ignore empty text)
// - toggle done by clicking the checkbox
// - delete a todo
// - show "No todos yet" when the list is empty
```
```jsx
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos((t) => [...t, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  };
  const toggle = (id) =>
    setTodos((t) => t.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  const remove = (id) => setTodos((t) => t.filter((todo) => todo.id !== id));

  return (
    <div>
      <form onSubmit={addTodo}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New todo" />
        <button type="submit">Add</button>
      </form>
      {todos.length === 0 ? (
        <p>No todos yet</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} />
              <span style={{ textDecoration: todo.done ? "line-through" : "none" }}>{todo.text}</span>
              <button onClick={() => remove(todo.id)} aria-label={`Delete ${todo.text}`}>✕</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```
> Key points: immutable updates with map/filter, a stable id as key, a form submit so Enter works, trimming empty input, and an empty state.
---
### ❓ 2. Debounced Search with API ⭐
```jsx
// Build a search box that calls
// https://dummyjson.com/products/search?q=... 
// - wait 400ms after the user stops typing
// - cancel the previous request when a new one starts
// - show loading, error and "No results" states
```
```jsx
function ProductSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | error | done

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setStatus("idle");
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus("loading");
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        setResults(data.products);
        setStatus("done");
      } catch (err) {
        if (err.name !== "AbortError") setStatus("error");
      }
    }, 400);

    return () => {
      clearTimeout(timer); // debounce
      controller.abort(); // cancel the old request
    };
  }, [query]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" />
      {status === "loading" && <p>Loading…</p>}
      {status === "error" && <p>Something went wrong. Try again.</p>}
      {status === "done" && results.length === 0 && <p>No results</p>}
      <ul>
        {results.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
}
```
> The cleanup function does both jobs: clearing the timeout debounces typing, and aborting stops an old response from overwriting a newer one (race condition).
---
### ❓ 3. Accordion
```jsx
// Build an accordion from an array of { title, content }.
// Only one section is open at a time; clicking an open one closes it.
```
```jsx
function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.title}>
            <button aria-expanded={isOpen} onClick={() => setOpenIndex(isOpen ? null : i)}>
              {item.title}
            </button>
            {isOpen && <div role="region">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
}
```
> Storing a single openIndex (instead of a boolean per item) guarantees only one panel is open. aria-expanded tells screen readers the state.
---
### ❓ 4. Tabs
```jsx
// Build Tabs from [{ label, content }]: clicking a tab shows its content.
// The first tab is active by default.
```
```jsx
function Tabs({ tabs }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={active === i ? "tab tab--active" : "tab"}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">{tabs[active].content}</div>
    </div>
  );
}
```
> One piece of state (the active index) drives both the highlighted tab and the visible panel, so they can never get out of sync.
---
### ❓ 5. Modal with Portal ⭐
```jsx
// Build a Modal that:
// - renders into document.body
// - closes on Escape, on the ✕ button and on overlay click
// - does NOT close when clicking inside the dialog
```
```jsx
function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="overlay" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        {children}
        <button onClick={onClose} aria-label="Close">✕</button>
      </div>
    </div>,
    document.body,
  );
}
```
> The portal avoids overflow and z-index clipping, stopPropagation keeps inside clicks from reaching the overlay, and the Escape listener is added only while open and removed in cleanup.
---
### ❓ 6. Star Rating
```jsx
// Build a 5-star rating: hovering previews the rating,
// clicking sets it, and the current value is shown.
```
```jsx
function StarRating({ max = 5, onChange }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div onMouseLeave={() => setHover(0)}>
      {Array.from({ length: max }, (_, i) => i + 1).map((star) => (
        <button
          key={star}
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
          onMouseEnter={() => setHover(star)}
          onClick={() => {
            setRating(star);
            onChange?.(star);
          }}
        >
          {star <= (hover || rating) ? "★" : "☆"}
        </button>
      ))}
      <p>{rating} / {max}</p>
    </div>
  );
}
```
> hover || rating shows the preview while hovering and falls back to the saved rating, with no extra state for "filled" stars.
---
### ❓ 7. Pagination
```jsx
// Show a list of items 5 per page with Prev / Next buttons and "Page 2 of 4".
// Disable Prev on the first page and Next on the last page.
```
```jsx
function PaginatedList({ items, pageSize = 5 }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const visible = items.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      <ul>
        {visible.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
      <span>Page {page} of {totalPages}</span>
      <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
    </div>
  );
}
```
> The visible items and total pages are derived during render instead of being stored in state, so they always match the current page.
---
### ❓ 8. Infinite Scroll
```jsx
// Load 10 more items from getItems(page) each time the user
// scrolls near the bottom. Stop when there is no more data.
```
```jsx
// mock API: 45 items, 10 per page
function getItems(page) {
  return new Promise((resolve) =>
    setTimeout(() => {
      const start = (page - 1) * 10;
      resolve(Array.from({ length: Math.max(0, Math.min(10, 45 - start)) }, (_, i) => ({ id: start + i + 1, title: `Item ${start + i + 1}` })));
    }, 400)
  );
}

function InfiniteList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef(null);

  useEffect(() => {
    let ignore = false;
    getItems(page).then((newItems) => {
      if (ignore) return;
      setItems((prev) => [...prev, ...newItems]);
      if (newItems.length < 10) setHasMore(false);
    });
    return () => {
      ignore = true;
    };
  }, [page]);

  useEffect(() => {
    if (!hasMore) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setPage((p) => p + 1);
    });
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore]);

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
      {hasMore ? <li ref={sentinelRef}>Loading more…</li> : <li>You've reached the end</li>}
    </ul>
  );
}
```
> An IntersectionObserver on a sentinel row is cheaper than listening to every scroll event. The observer is disconnected in cleanup, and the ignore flag drops responses after unmount.
---
### ❓ 9. Stopwatch
```jsx
// Build a stopwatch with Start, Stop and Reset that shows seconds with one decimal.
```
```jsx
function Stopwatch() {
  const [elapsed, setElapsed] = useState(0); // milliseconds
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    const start = Date.now() - elapsed;
    intervalRef.current = setInterval(() => setElapsed(Date.now() - start), 100);
    return () => clearInterval(intervalRef.current);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div>
      <p>{(elapsed / 1000).toFixed(1)}s</p>
      <button onClick={() => setRunning(true)} disabled={running}>Start</button>
      <button onClick={() => setRunning(false)} disabled={!running}>Stop</button>
      <button onClick={() => { setRunning(false); setElapsed(0); }}>Reset</button>
    </div>
  );
}
```
> Measuring from a start timestamp (instead of adding 100ms each tick) keeps the time accurate even if ticks are delayed. The interval is cleared whenever the stopwatch stops or unmounts.
---
### ✍️ Practice Task
- Build each component in under 30 minutes without looking.
- Add tests for the Todo list and Accordion with React Testing Library.
- Combine Debounced Search + Pagination into one product search page.
