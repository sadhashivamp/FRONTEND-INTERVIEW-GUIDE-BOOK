export type ReactExample = { name: string; app: string; css: string }

const BASE_CSS = `.card {
  max-width: 420px;
  padding: 20px;
  border: 2px solid #141414;
  border-radius: 12px;
  background: #fff7c2;
}

button {
  padding: 8px 14px;
  margin-right: 8px;
  border: 2px solid #141414;
  border-radius: 8px;
  background: #ffdd1f;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

input {
  padding: 8px 10px;
  border: 2px solid #141414;
  border-radius: 8px;
  font: inherit;
}
`

export const REACT_STARTER: ReactExample = {
  name: 'Counter',
  app: `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Count: {count}</h2>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <p>Edit this code and the preview updates as you type.</p>
    </div>
  );
}
`,
  css: BASE_CSS,
}

export const REACT_EXAMPLES: ReactExample[] = [
  REACT_STARTER,
  {
    name: 'Todo list',
    app: `import { useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Revise closures", done: true },
    { id: 2, text: "Practice useEffect", done: false },
  ]);
  const [text, setText] = useState("");

  function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  }

  function toggle(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function remove(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  const left = todos.filter((t) => !t.done).length;

  return (
    <div className="card">
      <h2>Todos ({left} left)</h2>
      <form onSubmit={addTodo}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a task" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            <label style={{ textDecoration: t.done ? "line-through" : "none" }}>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} /> {t.text}
            </label>{" "}
            <button onClick={() => remove(t.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
`,
    css: BASE_CSS + `
ul { padding-left: 0; list-style: none; }
li { margin: 8px 0; }
li button { padding: 2px 8px; }
`,
  },
  {
    name: 'useEffect: fetch data',
    app: `import { useEffect, useState } from "react";

// A fake API so this works offline. Swap it for fetch("https://...") if you like.
function fakeFetchUsers() {
  return new Promise((resolve) =>
    setTimeout(() => resolve([
      { id: 1, name: "Anita" },
      { id: 2, name: "Ravi" },
      { id: 3, name: "Divya" },
    ]), 800)
  );
}

export default function App() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let ignore = false; // avoids setting state after unmount or a newer request
    fakeFetchUsers()
      .then((data) => {
        if (!ignore) {
          setUsers(data);
          setStatus("done");
        }
      })
      .catch(() => !ignore && setStatus("error"));
    return () => {
      ignore = true;
    };
  }, []);

  if (status === "loading") return <p>Loading users…</p>;
  if (status === "error") return <p>Something went wrong.</p>;

  return (
    <div className="card">
      <h2>Users</h2>
      <ul>
        {users.map((u) => <li key={u.id}>{u.name}</li>)}
      </ul>
    </div>
  );
}
`,
    css: BASE_CSS,
  },
  {
    name: 'Custom hook: useLocalStorage',
    app: `import { useEffect, useState } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  return [value, setValue];
}

export default function App() {
  const [name, setName] = useLocalStorage("demo-name", "");

  return (
    <div className="card">
      <h2>Hello, {name || "stranger"}!</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" />
      <p>Type a name, then press Run again: the value is still there.</p>
    </div>
  );
}
`,
    css: BASE_CSS,
  },
  {
    name: 'Debounced search',
    app: `import { useEffect, useMemo, useState } from "react";

const FRUITS = ["Apple", "Banana", "Cherry", "Grapes", "Guava", "Mango", "Orange", "Papaya", "Pineapple", "Watermelon"];

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id); // cancel if the user keeps typing
  }, [value, delay]);
  return debounced;
}

export default function App() {
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query, 400);

  const results = useMemo(() => {
    console.log("searching for:", debounced);
    return FRUITS.filter((f) => f.toLowerCase().includes(debounced.toLowerCase()));
  }, [debounced]);

  return (
    <div className="card">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search fruits" />
      <p>Watch the console: it only searches after you stop typing.</p>
      <ul>
        {results.map((r) => <li key={r}>{r}</li>)}
      </ul>
    </div>
  );
}
`,
    css: BASE_CSS,
  },
  {
    name: 'useRef and focus',
    app: `import { useRef, useState } from "react";

export default function App() {
  const inputRef = useRef(null);
  const renders = useRef(0);
  const [text, setText] = useState("");

  renders.current += 1; // changing a ref does not cause a re-render

  return (
    <div className="card">
      <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => inputRef.current.focus()}>Focus input</button>
      <p>This component has rendered {renders.current} times.</p>
    </div>
  );
}
`,
    css: BASE_CSS,
  },
  {
    name: 'Context: theme switch',
    app: `import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function Panel() {
  const theme = useContext(ThemeContext);
  const style = {
    padding: 16,
    borderRadius: 10,
    background: theme === "dark" ? "#1d2939" : "#fff7c2",
    color: theme === "dark" ? "#fff" : "#141414",
  };
  return <div style={style}>The current theme is {theme}.</div>;
}

export default function App() {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={theme}>
      <button onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}>Toggle theme</button>
      <div style={{ marginTop: 12 }}>
        <Panel />
      </div>
    </ThemeContext.Provider>
  );
}
`,
    css: BASE_CSS,
  },
  {
    name: 'useReducer: cart',
    app: `import { useReducer } from "react";

const initial = { items: [] };

function reducer(state, action) {
  switch (action.type) {
    case "add": {
      const found = state.items.find((i) => i.name === action.name);
      if (found) {
        return { items: state.items.map((i) => (i.name === action.name ? { ...i, qty: i.qty + 1 } : i)) };
      }
      return { items: [...state.items, { name: action.name, price: action.price, qty: 1 }] };
    }
    case "clear":
      return initial;
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initial);
  const total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="card">
      <button onClick={() => dispatch({ type: "add", name: "Book", price: 300 })}>Add book</button>
      <button onClick={() => dispatch({ type: "add", name: "Pen", price: 20 })}>Add pen</button>
      <button onClick={() => dispatch({ type: "clear" })}>Clear</button>
      <ul>
        {state.items.map((i) => <li key={i.name}>{i.name} × {i.qty}</li>)}
      </ul>
      <strong>Total: ₹{total}</strong>
    </div>
  );
}
`,
    css: BASE_CSS,
  },
]
