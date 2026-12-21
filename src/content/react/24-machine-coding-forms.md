## Machine Coding: Forms & Interactions
These problems are favourites because they look easy but hide tricky state: a parent checkbox that depends on its children, an optimistic update that must roll back, or undo history. Interviewers use them to see whether you derive state correctly and handle async edge cases.
---
### ❓ 1. Nested Checkboxes ⭐
```jsx
// Build a checkbox tree (like file permissions or filters):
// - checking a parent checks all its children
// - checking all children checks the parent
// - if only some children are checked, the parent shows "indeterminate" (–)
// - works for any depth
```
```jsx
const TREE = [
  { id: "fruits", label: "Fruits", children: [
    { id: "apple", label: "Apple" },
    { id: "mango", label: "Mango" },
    { id: "citrus", label: "Citrus", children: [{ id: "orange", label: "Orange" }, { id: "lemon", label: "Lemon" }] },
  ] },
  { id: "veg", label: "Vegetables", children: [{ id: "carrot", label: "Carrot" }, { id: "potato", label: "Potato" }] },
];

// only leaf ids are stored; parents are derived from their leaves
const leavesOf = (node) => (node.children ? node.children.flatMap(leavesOf) : [node.id]);

function Node({ node, checked, onToggle }) {
  const ref = useRef(null);
  const leaves = leavesOf(node);
  const count = leaves.filter((id) => checked.has(id)).length;
  const all = count === leaves.length;
  const some = count > 0 && !all;

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = some; // indeterminate has no HTML attribute
  }, [some]);

  return (
    <li style={{ listStyle: "none" }}>
      <label>
        <input ref={ref} type="checkbox" checked={all} onChange={() => onToggle(leaves, !all)} /> {node.label}
      </label>
      {node.children && (
        <ul style={{ paddingLeft: 20 }}>
          {node.children.map((child) => (
            <Node key={child.id} node={child} checked={checked} onToggle={onToggle} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function CheckboxTree() {
  const [checked, setChecked] = useState(() => new Set(["apple"]));

  const onToggle = (ids, value) =>
    setChecked((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => (value ? next.add(id) : next.delete(id)));
      return next;
    });

  return (
    <div>
      <ul style={{ paddingLeft: 0 }}>
        {TREE.map((n) => (
          <Node key={n.id} node={n} checked={checked} onToggle={onToggle} />
        ))}
      </ul>
      <p>Selected: {[...checked].join(", ") || "nothing"}</p>
    </div>
  );
}
```
> The key idea: store only the checked leaves, and compute every parent's state (all, some, none) from them. Then parents can never disagree with their children. indeterminate can only be set from JavaScript, which is why a ref and an effect are used.
---
### ❓ 2. Transfer List ⭐
```jsx
// Build a transfer list (two boxes, like "Available" and "Selected"):
// - select items with checkboxes in either list
// - ">" moves checked items right, "<" moves them left
// - ">>" and "<<" move everything
// - buttons are disabled when there is nothing to move
```
```jsx
export default function TransferList() {
  const [left, setLeft] = useState(["HTML", "CSS", "JavaScript", "TypeScript"]);
  const [right, setRight] = useState(["React"]);
  const [selected, setSelected] = useState(new Set());

  const toggle = (item) =>
    setSelected((s) => {
      const next = new Set(s);
      next.has(item) ? next.delete(item) : next.add(item);
      return next;
    });

  const move = (from, setFrom, setTo, items) => {
    setFrom(from.filter((x) => !items.includes(x)));
    setTo((to) => [...to, ...items]);
    setSelected((s) => new Set([...s].filter((x) => !items.includes(x))));
  };

  const leftChecked = left.filter((x) => selected.has(x));
  const rightChecked = right.filter((x) => selected.has(x));

  const box = (title, items) => (
    <fieldset style={{ minWidth: 150, minHeight: 160 }}>
      <legend>{title} ({items.length})</legend>
      {items.map((item) => (
        <label key={item} style={{ display: "block" }}>
          <input type="checkbox" checked={selected.has(item)} onChange={() => toggle(item)} /> {item}
        </label>
      ))}
    </fieldset>
  );

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      {box("Available", left)}
      <div style={{ display: "grid", gap: 6 }}>
        <button onClick={() => move(left, setLeft, setRight, left)} disabled={!left.length} aria-label="Move all right">»</button>
        <button onClick={() => move(left, setLeft, setRight, leftChecked)} disabled={!leftChecked.length} aria-label="Move selected right">›</button>
        <button onClick={() => move(right, setRight, setLeft, rightChecked)} disabled={!rightChecked.length} aria-label="Move selected left">‹</button>
        <button onClick={() => move(right, setRight, setLeft, right)} disabled={!right.length} aria-label="Move all left">«</button>
      </div>
      {box("Selected", right)}
    </div>
  );
}
```
> One shared Set of selected items works for both lists because items are unique, and "which items are checked on the left" is derived by filtering. Each button is disabled when its move would do nothing, which is an edge case interviewers check.
---
### ❓ 3. Signup Form with Password Strength ⭐
```jsx
// Build a signup form:
// - email, password, confirm password
// - live password strength meter (weak / medium / strong) with rules shown as a checklist
// - show errors only after a field is touched (blurred), not while the user starts typing
// - disable Submit until the form is valid
```
```jsx
const RULES = [
  { id: "len", label: "At least 8 characters", test: (p) => p.length >= 8 },
  { id: "upper", label: "An uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { id: "num", label: "A number", test: (p) => /\d/.test(p) },
  { id: "special", label: "A special character", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

export default function SignupForm() {
  const [values, setValues] = useState({ email: "", password: "", confirm: "" });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const passed = RULES.filter((r) => r.test(values.password)).length;
  const strength = passed <= 1 ? "Weak" : passed <= 3 ? "Medium" : "Strong";
  const errors = {
    email: /^\S+@\S+\.\S+$/.test(values.email) ? "" : "Enter a valid email",
    password: passed === RULES.length ? "" : "Password doesn't meet all rules",
    confirm: values.confirm === values.password && values.confirm ? "" : "Passwords don't match",
  };
  const valid = Object.values(errors).every((e) => !e);

  const field = (name, label, type = "text") => (
    <label style={{ display: "block", marginBottom: 10 }}>
      {label}
      <br />
      <input
        type={type}
        value={values[name]}
        onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
        onBlur={() => setTouched((t) => ({ ...t, [name]: true }))}
        aria-invalid={touched[name] && !!errors[name]}
      />
      {touched[name] && errors[name] && <span style={{ display: "block", color: "#c62828" }}>{errors[name]}</span>}
    </label>
  );

  if (submitted) return <p>✅ Account created for {values.email}</p>;

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (valid) setSubmitted(true); }} style={{ maxWidth: 300 }} noValidate>
      {field("email", "Email", "email")}
      {field("password", "Password", "password")}
      <div aria-live="polite" style={{ marginBottom: 10 }}>
        <meter min="0" max="4" low="2" high="3" optimum="4" value={passed} style={{ width: "100%" }} />
        <div>Strength: <strong>{values.password ? strength : "–"}</strong></div>
        <ul style={{ margin: 4, paddingLeft: 18 }}>
          {RULES.map((r) => (
            <li key={r.id} style={{ color: r.test(values.password) ? "#2e7d32" : "#777" }}>
              {r.test(values.password) ? "✓" : "○"} {r.label}
            </li>
          ))}
        </ul>
      </div>
      {field("confirm", "Confirm password", "password")}
      <button type="submit" disabled={!valid}>Create account</button>
    </form>
  );
}
```
> Errors and strength are derived from the values on every render, so they're always correct; only the values and the "touched" flags are state. Showing errors after blur avoids shouting "invalid email" at someone who has typed one letter.
---
### ❓ 4. Like Button with Optimistic Update ⭐
```jsx
// Build a like button for a post:
// - clicking updates the heart and count immediately (optimistic)
// - then calls a fake API that fails 30% of the time
// - on failure, roll back and show an error message
// - ignore extra clicks while a request is in flight
```
```jsx
// fake API: fails sometimes so you can see the rollback
function likeApi(liked) {
  return new Promise((resolve, reject) =>
    setTimeout(() => (Math.random() < 0.3 ? reject(new Error("Network error")) : resolve(liked)), 600)
  );
}

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(41);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const toggle = async () => {
    if (pending) return;
    const prev = { liked, count };
    const next = !liked;
    setLiked(next); // optimistic: update first
    setCount((c) => c + (next ? 1 : -1));
    setPending(true);
    setError("");
    try {
      await likeApi(next);
    } catch (e) {
      setLiked(prev.liked); // roll back to exactly what was there
      setCount(prev.count);
      setError("Couldn't save your like. Try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div>
      <button onClick={toggle} aria-pressed={liked} disabled={pending} style={{ fontSize: 18, padding: "6px 14px" }}>
        {liked ? "❤️" : "🤍"} {count}
      </button>
      {pending && <span style={{ marginLeft: 8 }}>Saving…</span>}
      {error && <p role="alert" style={{ color: "#c62828" }}>{error}</p>}
    </div>
  );
}
```
> Optimistic UI makes the app feel instant: show the result first, then confirm with the server. Saving the previous values before the request makes the rollback exact, and the pending flag stops double clicks from sending two requests.
---
### ❓ 5. Undoable Counter ⭐
```jsx
// Build a counter with buttons /2, -1, +1, x2
// - show a history list of changes: "+1 (5 → 6)"
// - Undo and Redo buttons, disabled when not possible
// - doing a new action after undo clears the redo list
```
```jsx
const ACTIONS = [
  { label: "/2", apply: (n) => n / 2 },
  { label: "-1", apply: (n) => n - 1 },
  { label: "+1", apply: (n) => n + 1 },
  { label: "x2", apply: (n) => n * 2 },
];

export default function UndoableCounter() {
  const [history, setHistory] = useState([{ value: 0, label: "start" }]);
  const [position, setPosition] = useState(0); // index of the current entry
  const value = history[position].value;

  const doAction = (action) => {
    const entry = { value: action.apply(value), label: action.label };
    setHistory((h) => [...h.slice(0, position + 1), entry]); // drop the redo branch
    setPosition((p) => p + 1);
  };

  return (
    <div>
      <p style={{ fontSize: 40, margin: "8px 0" }}>{value}</p>
      <div style={{ display: "flex", gap: 6 }}>
        {ACTIONS.map((a) => (
          <button key={a.label} onClick={() => doAction(a)}>{a.label}</button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
        <button onClick={() => setPosition((p) => p - 1)} disabled={position === 0}>Undo</button>
        <button onClick={() => setPosition((p) => p + 1)} disabled={position === history.length - 1}>Redo</button>
      </div>
      <ol>
        {history.slice(1).map((h, i) => (
          <li key={i} style={{ opacity: i + 1 > position ? 0.4 : 1 }}>
            {h.label} ({history[i].value} → {h.value})
          </li>
        ))}
      </ol>
    </div>
  );
}
```
> Undo/redo is just a list of snapshots plus a pointer. Undo and redo move the pointer; a new action cuts off everything after the pointer. The same pattern powers undo in editors and drawing apps.
---
### ❓ 6. Theme Switcher (Dark Mode) ⭐
```jsx
// Build light / dark / system theme switching:
// - any component can read and change the theme (no prop drilling)
// - "system" follows the OS setting and updates if the OS changes
// - the choice is saved and restored after a refresh
```
```jsx
const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [choice, setChoice] = useState(() => {
    try { return localStorage.getItem("theme") || "system"; } catch { return "system"; }
  });
  const [systemDark, setSystemDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setSystemDark(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    try { localStorage.setItem("theme", choice); } catch {}
  }, [choice]);

  const theme = choice === "system" ? (systemDark ? "dark" : "light") : choice;
  const value = useMemo(() => ({ choice, theme, setChoice }), [choice, theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

const useTheme = () => useContext(ThemeContext);

function ThemePicker() {
  const { choice, setChoice } = useTheme();
  return (
    <div role="radiogroup" aria-label="Theme" style={{ display: "flex", gap: 6 }}>
      {["light", "dark", "system"].map((t) => (
        <button key={t} role="radio" aria-checked={choice === t} onClick={() => setChoice(t)} style={{ fontWeight: choice === t ? 700 : 400 }}>
          {t}
        </button>
      ))}
    </div>
  );
}

function Page() {
  const { theme } = useTheme();
  const dark = theme === "dark";
  return (
    <div style={{ padding: 20, borderRadius: 12, background: dark ? "#1d2939" : "#fff", color: dark ? "#f2f4f7" : "#1d2939" }}>
      <ThemePicker />
      <p>The current theme is <strong>{theme}</strong>.</p>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Page />
    </ThemeProvider>
  );
}
```
> The user's choice (light, dark, system) is state; the actual theme is derived from the choice and the OS setting. useMemo keeps the context value stable so consumers only re-render when the theme really changes. In a real app you'd also set a class on html to avoid a flash of the wrong theme.
---
### ❓ 7. Copy to Clipboard Button
```jsx
// Build a "Copy" button for a code snippet or referral code:
// - copies the text to the clipboard
// - shows "Copied!" for 2 seconds, then back to "Copy"
// - shows "Copy failed" if the browser blocks it
```
```jsx
function useCopy(timeout = 2000) {
  const [status, setStatus] = useState("idle"); // idle | copied | failed
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), timeout);
  };

  return [status, copy];
}

export default function ReferralCode() {
  const code = "CHINNA-2026";
  const [status, copy] = useCopy();
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <code style={{ padding: "6px 10px", background: "#f4f4f4", borderRadius: 6 }}>{code}</code>
      <button onClick={() => copy(code)} aria-live="polite">
        {status === "copied" ? "Copied!" : status === "failed" ? "Copy failed" : "Copy"}
      </button>
    </div>
  );
}
```
> Wrapping the logic in a useCopy hook makes it reusable for every copy button. The timer is stored in a ref so a second click restarts it, and it's cleared on unmount to avoid setting state on an unmounted component.
---
### ❓ 8. Read More / Read Less
```jsx
// Build a text component that:
// - shows only the first 3 lines of long text with "Read more"
// - expands to the full text with "Read less"
// - hides the button when the text is short enough to fit
```
```jsx
function ReadMore({ children, lines = 3 }) {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el && !expanded) setOverflows(el.scrollHeight > el.clientHeight + 1);
  }, [children, expanded]);

  const clamp = expanded
    ? {}
    : { display: "-webkit-box", WebkitLineClamp: lines, WebkitBoxOrient: "vertical", overflow: "hidden" };

  return (
    <div style={{ maxWidth: 360 }}>
      <p ref={ref} style={{ margin: 0, lineHeight: 1.5, ...clamp }}>{children}</p>
      {(overflows || expanded) && (
        <button onClick={() => setExpanded((e) => !e)} aria-expanded={expanded} style={{ marginTop: 4 }}>
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
    </div>
  );
}

export default function App() {
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <ReadMore>
        React is a JavaScript library for building user interfaces. It lets you build UIs from small, reusable
        pieces called components. React updates only what changed using a virtual DOM, and with hooks you can use
        state and side effects in function components. It is used by Meta, Netflix, Airbnb and thousands of other
        companies, and it's the most asked frontend skill in interviews.
      </ReadMore>
      <ReadMore>Short text needs no button.</ReadMore>
    </div>
  );
}
```
> CSS line-clamp does the truncation; JavaScript only measures whether the text actually overflows, so short text gets no button. useLayoutEffect measures before the browser paints, which avoids the button flickering in.
---
### 🎯 Interview Questions
- How do you avoid out-of-sync parent checkboxes in a tree? → Store only the leaf selections and derive each parent's checked/indeterminate state from its leaves during render.
- What is an optimistic update, and what can go wrong? → Updating the UI before the server confirms. If the request fails you must roll back to the exact previous state, and you must handle double clicks and responses arriving out of order.
- How would you implement undo/redo for any state? → Keep an array of past states and a pointer (or past, present and future stacks). Undo/redo move the pointer; a new change drops the future.
- Why is indeterminate set with a ref instead of a prop? → It's a DOM property with no HTML attribute, so React can't set it from JSX. You set it imperatively with a ref in an effect.
- When should you use useLayoutEffect instead of useEffect? → When you must read layout (sizes, scroll positions) and update state before the browser paints, to avoid a visible flicker. Use useEffect for everything else.
---
### ✍️ Practice Task
- Add a "Select all" checkbox and a search filter to the transfer list.
- Make the like button handle quick like → unlike clicks without losing the last one.
- Add keyboard shortcuts (Ctrl+Z / Ctrl+Y) to the undoable counter.
