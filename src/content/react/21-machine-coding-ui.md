## Machine Coding: UI Components
These are the reusable widgets interviewers ask for most often. Each one tests a different skill: focus handling (OTP), timers and cleanup (toast, carousel), and keyboard accessibility (dropdown). Read the requirements, build it yourself, then open the solution and try it in the React editor.
---
### ❓ 1. OTP Input ⭐
```jsx
// Build a 6-digit OTP input:
// - 6 boxes, one digit each, only numbers allowed
// - typing a digit moves focus to the next box
// - Backspace on an empty box moves focus back
// - pasting "123456" fills all boxes
// - show "Verify" enabled only when all 6 digits are filled
```
```jsx
function OtpInput({ length = 6, onComplete }) {
  const [values, setValues] = useState(Array(length).fill(""));
  const inputs = useRef([]);

  const focus = (i) => inputs.current[i]?.focus();

  const handleChange = (i, e) => {
    const digit = e.target.value.replace(/\D/g, "").slice(-1);
    const next = [...values];
    next[i] = digit;
    setValues(next);
    if (digit && i < length - 1) focus(i + 1);
    if (next.every(Boolean)) onComplete?.(next.join(""));
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !values[i] && i > 0) focus(i - 1);
    if (e.key === "ArrowLeft" && i > 0) focus(i - 1);
    if (e.key === "ArrowRight" && i < length - 1) focus(i + 1);
  };

  const handlePaste = (e) => {
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length).split("");
    if (!digits.length) return;
    e.preventDefault();
    const next = Array(length).fill("").map((_, i) => digits[i] ?? "");
    setValues(next);
    focus(Math.min(digits.length, length - 1));
    if (next.every(Boolean)) onComplete?.(next.join(""));
  };

  return (
    <div style={{ display: "flex", gap: 8 }} onPaste={handlePaste}>
      {values.map((v, i) => (
        <input
          key={i}
          ref={(el) => (inputs.current[i] = el)}
          value={v}
          onChange={(e) => handleChange(i, e)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label={`Digit ${i + 1}`}
          style={{ width: 40, height: 48, textAlign: "center", fontSize: 22 }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [code, setCode] = useState("");
  return (
    <div>
      <h3>Enter the code we sent you</h3>
      <OtpInput onComplete={setCode} />
      <button disabled={code.length !== 6} style={{ marginTop: 12 }}>Verify</button>
      {code && <p>Code: {code}</p>}
    </div>
  );
}
```
> One array in state holds the digits; refs to each input let you move focus. Handling paste on the wrapper fills every box at once, and inputMode="numeric" opens the number keypad on phones.
---
### ❓ 2. Progress Bar ⭐
```jsx
// Build a progress bar:
// - takes a value from 0 to 100 and fills to that width with the % in the middle
// - clamp values outside 0–100
// - animate smoothly when the value changes
// - accessible: screen readers should read the current value
// - add a button that starts a fake upload (0 → 100 in about 3 seconds)
```
```jsx
function ProgressBar({ value }) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ position: "relative", height: 24, background: "#eee", borderRadius: 12, overflow: "hidden" }}
    >
      <div
        style={{
          height: "100%",
          width: "100%",
          background: "#2e7d32",
          transform: `translateX(${pct - 100}%)`,
          transition: "transform 0.3s ease",
        }}
      />
      <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontWeight: 700 }}>
        {Math.round(pct)}%
      </span>
    </div>
  );
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (progress >= 100) {
      setRunning(false);
      return;
    }
    const id = setTimeout(() => setProgress((p) => Math.min(100, p + 5)), 150);
    return () => clearTimeout(id);
  }, [running, progress]);

  return (
    <div style={{ maxWidth: 360 }}>
      <ProgressBar value={progress} />
      <button onClick={() => { setProgress(0); setRunning(true); }} disabled={running} style={{ marginTop: 12 }}>
        {progress === 100 ? "Upload again" : "Start upload"}
      </button>
    </div>
  );
}
```
> Moving the bar with transform instead of width is cheaper for the browser to animate. The timer is cleared in the effect cleanup, and role="progressbar" with aria-valuenow lets screen readers announce the progress.
---
### ❓ 3. Toast Notifications ⭐
```jsx
// Build a toast system:
// - buttons show success / error / info toasts
// - each toast hides itself after 3 seconds
// - toasts can be closed early with ✕
// - several toasts can stack; newest at the bottom
// - any component should be able to show a toast (no prop drilling)
```
```jsx
const ToastContext = createContext(null);

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const show = useCallback(
    (message, type = "info") => {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t, { id, message, type }]);
      setTimeout(() => remove(id), 3000);
    },
    [remove]
  );

  const colors = { success: "#2e7d32", error: "#c62828", info: "#1565c0" };

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" style={{ position: "fixed", right: 16, bottom: 16, display: "grid", gap: 8 }}>
        {toasts.map((t) => (
          <div key={t.id} role="status" style={{ background: colors[t.type], color: "#fff", padding: "10px 14px", borderRadius: 8, display: "flex", gap: 12 }}>
            <span>{t.message}</span>
            <button onClick={() => remove(t.id)} aria-label="Close" style={{ background: "none", border: 0, color: "#fff", cursor: "pointer" }}>
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

const useToast = () => useContext(ToastContext);

function SaveButtons() {
  const toast = useToast();
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <button onClick={() => toast("Saved!", "success")}>Success</button>
      <button onClick={() => toast("Something went wrong", "error")}>Error</button>
      <button onClick={() => toast("New version available")}>Info</button>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <SaveButtons />
    </ToastProvider>
  );
}
```
> Context gives every component a show function without prop drilling, and useCallback keeps that function stable so consumers don't re-render. aria-live="polite" makes screen readers read new toasts.
---
### ❓ 4. Image Carousel ⭐
```jsx
// Build an image carousel:
// - Previous / Next buttons, wrap around at the ends
// - dots to jump to any slide, the current dot highlighted
// - auto-play every 3 seconds, paused while the mouse is over it
// - Left / Right arrow keys work when the carousel is focused
```
```jsx
const SLIDES = [
  { id: 1, title: "Mountains", color: "#5c6bc0" },
  { id: 2, title: "Beach", color: "#26a69a" },
  { id: 3, title: "City", color: "#ef6c00" },
  { id: 4, title: "Forest", color: "#2e7d32" },
];

function Carousel({ slides, interval = 3000 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(index + 1), interval);
    return () => clearTimeout(id);
  }, [index, paused, interval, go]);

  return (
    <div
      tabIndex={0}
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      style={{ width: 360, outlineOffset: 4 }}
    >
      <div style={{ overflow: "hidden", borderRadius: 12 }}>
        <div style={{ display: "flex", transform: `translateX(-${index * 100}%)`, transition: "transform 0.4s" }}>
          {slides.map((s) => (
            <div key={s.id} style={{ flex: "0 0 100%", height: 180, background: s.color, color: "#fff", display: "grid", placeItems: "center", fontSize: 28 }}>
              {s.title}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
        <button onClick={() => go(index - 1)} aria-label="Previous slide">‹</button>
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            style={{ width: 12, height: 12, borderRadius: "50%", padding: 0, border: 0, background: i === index ? "#222" : "#bbb" }}
          />
        ))}
        <button onClick={() => go(index + 1)} aria-label="Next slide">›</button>
      </div>
    </div>
  );
}

export default function App() {
  return <Carousel slides={SLIDES} />;
}
```
> The modulo in go() makes Previous on the first slide wrap to the last. Using setTimeout that restarts whenever index changes means a manual click also resets the auto-play timer, and the cleanup stops it when paused or unmounted.
---
### ❓ 5. Tag Input (Multi-Select Chips)
```jsx
// Build a tag input:
// - type a tag and press Enter or comma to add it as a chip
// - no empty or duplicate tags (case-insensitive)
// - click ✕ on a chip to remove it
// - Backspace in an empty input removes the last tag
// - maximum 5 tags
```
```jsx
function TagInput({ max = 5 }) {
  const [tags, setTags] = useState(["react", "javascript"]);
  const [text, setText] = useState("");

  const addTag = () => {
    const tag = text.trim().toLowerCase();
    if (!tag || tags.includes(tag) || tags.length >= max) return setText("");
    setTags([...tags, tag]);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    } else if (e.key === "Backspace" && !text && tags.length) {
      setTags(tags.slice(0, -1));
    }
  };

  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, border: "1px solid #999", padding: 6, borderRadius: 8 }}>
        {tags.map((tag) => (
          <span key={tag} style={{ background: "#e3f2fd", padding: "4px 8px", borderRadius: 999 }}>
            {tag}{" "}
            <button onClick={() => setTags(tags.filter((t) => t !== tag))} aria-label={`Remove ${tag}`} style={{ border: 0, background: "none", cursor: "pointer" }}>
              ✕
            </button>
          </span>
        ))}
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addTag}
          placeholder={tags.length >= max ? "Max reached" : "Add a tag"}
          disabled={tags.length >= max}
          aria-label="Add a tag"
          style={{ border: 0, outline: "none", flex: 1, minWidth: 100 }}
        />
      </div>
      <p>{tags.length}/{max} tags</p>
    </div>
  );
}

export default function App() {
  return <TagInput />;
}
```
> All rules live in addTag, so Enter, comma and blur behave the same way. Comparing lowercase values stops "React" and "react" both being added.
---
### ❓ 6. Accessible Dropdown (Custom Select)
```jsx
// Build a custom select (like a styled <select>):
// - click the button to open a list of options
// - click an option to choose it and close the list
// - keyboard: Enter/Space/ArrowDown opens, Up/Down moves, Enter chooses, Escape closes
// - clicking outside closes it
```
```jsx
const OPTIONS = ["Hyderabad", "Bengaluru", "Chennai", "Pune", "Delhi"];

function Select({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (!ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const choose = (i) => {
    onChange(options[i]);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!open && ["Enter", " ", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      setActive(Math.max(0, options.indexOf(value)));
      setOpen(true);
    } else if (open) {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, options.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
      if (e.key === "Enter") { e.preventDefault(); choose(active); }
      if (e.key === "Escape") setOpen(false);
    }
  };

  return (
    <div ref={ref} style={{ position: "relative", width: 220 }}>
      <button
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={handleKeyDown}
        style={{ width: "100%", textAlign: "left", padding: 8 }}
      >
        {value || "Choose a city"} ▾
      </button>
      {open && (
        <ul role="listbox" style={{ position: "absolute", width: "100%", margin: 0, padding: 0, listStyle: "none", border: "1px solid #999", background: "#fff" }}>
          {options.map((opt, i) => (
            <li
              key={opt}
              role="option"
              aria-selected={opt === value}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => { e.preventDefault(); choose(i); }}
              style={{ padding: 8, background: i === active ? "#e3f2fd" : "transparent", fontWeight: opt === value ? 700 : 400 }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function App() {
  const [city, setCity] = useState("");
  return (
    <div>
      <Select options={OPTIONS} value={city} onChange={setCity} />
      <p>Selected: {city || "none"}</p>
    </div>
  );
}
```
> The component is controlled (value and onChange come from the parent), so it works like a real input. A document mousedown listener, removed in cleanup, closes it on outside clicks, and keyboard handling keeps it usable without a mouse.
---
### 🎯 Interview Questions
- Why use refs in the OTP input instead of state for focus? → Focus is an imperative DOM action, not something to render. Refs give direct access to each input element without causing re-renders.
- How would you make the toast system work outside React components, like in an API helper? → Keep a small store (or event emitter) outside React that the provider subscribes to, and export a toast() function that pushes into that store.
- Why animate with transform instead of width or left? → transform doesn't trigger layout, so the browser can animate it on the GPU smoothly; width and left cause layout on every frame.
- How do you close a dropdown when clicking outside? → Add a mousedown listener on document while it's open, check whether the click target is inside the component's ref, and remove the listener in the effect cleanup.
- What accessibility attributes does a custom dropdown need? → aria-haspopup and aria-expanded on the button, role="listbox" on the list, role="option" and aria-selected on items, plus full keyboard support.
---
### ✍️ Practice Task
- Add a countdown "Resend OTP in 30s" link to the OTP input.
- Make the toast system support a position prop (top-right, bottom-center).
- Add touch swipe support to the carousel.
- Add type-to-search to the dropdown (pressing "P" jumps to Pune).
