## Machine Coding: Real Apps & Performance
Senior rounds often ask for a mini real-world app: a chat screen, a job board that loads pages from an API, an image gallery, or a list with thousands of rows. These test async data, scrolling, keyboard handling and performance thinking. Mocked APIs are used so every solution works offline.
---
### ❓ 1. Virtualized List (10,000 Rows) ⭐
```jsx
// Render a list of 10,000 users that scrolls smoothly:
// - fixed row height of 40px, list height 400px
// - only render the rows that are visible (plus a few extra)
// - the scrollbar must still look like all 10,000 rows are there
```
```jsx
const ROW_HEIGHT = 40;
const HEIGHT = 400;
const OVERSCAN = 5; // extra rows above and below so fast scrolling doesn't show gaps
const USERS = Array.from({ length: 10000 }, (_, i) => ({ id: i + 1, name: `User ${i + 1}` }));

function VirtualList({ items, rowHeight, height }) {
  const [scrollTop, setScrollTop] = useState(0);

  const start = Math.max(0, Math.floor(scrollTop / rowHeight) - OVERSCAN);
  const end = Math.min(items.length, Math.ceil((scrollTop + height) / rowHeight) + OVERSCAN);
  const visible = items.slice(start, end);

  return (
    <div onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)} style={{ height, overflowY: "auto", border: "1px solid #ccc" }}>
      {/* full-height spacer keeps the scrollbar correct */}
      <div style={{ height: items.length * rowHeight, position: "relative" }}>
        {visible.map((item, i) => (
          <div
            key={item.id}
            style={{ position: "absolute", top: (start + i) * rowHeight, height: rowHeight, left: 0, right: 0, padding: "0 12px", display: "flex", alignItems: "center", borderBottom: "1px solid #eee" }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ maxWidth: 320 }}>
      <p>10,000 rows, but only about 20 are in the DOM.</p>
      <VirtualList items={USERS} rowHeight={ROW_HEIGHT} height={HEIGHT} />
    </div>
  );
}
```
> Virtualisation (windowing) renders only the rows in view and positions them absolutely inside a spacer as tall as the whole list. The DOM stays small no matter how long the list is. Libraries like react-window do this, but interviewers want to see you build it.
---
### ❓ 2. Chat App UI ⭐
```jsx
// Build a chat screen:
// - list of messages; mine on the right, theirs on the left
// - type and press Enter (or Send) to add a message; Shift+Enter adds a new line
// - after you send, the other person "types…" and replies after 1 second
// - auto-scroll to the newest message
```
```jsx
const REPLIES = ["Nice! 😄", "Tell me more", "Sounds good", "Haha, true", "Let's discuss tomorrow"];

export default function Chat() {
  const [messages, setMessages] = useState([{ id: 1, from: "them", text: "Hi Chinna! How's the interview prep going?" }]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  const replyTimer = useRef();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  useEffect(() => () => clearTimeout(replyTimer.current), []);

  const send = () => {
    const value = text.trim();
    if (!value) return;
    setMessages((m) => [...m, { id: Date.now(), from: "me", text: value }]);
    setText("");
    setTyping(true);
    clearTimeout(replyTimer.current);
    replyTimer.current = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: Date.now(), from: "them", text: REPLIES[Math.floor(Math.random() * REPLIES.length)] }]);
    }, 1000);
  };

  return (
    <div style={{ width: 320, border: "1px solid #ccc", borderRadius: 12, display: "flex", flexDirection: "column", height: 380 }}>
      <div role="log" aria-live="polite" style={{ flex: 1, overflowY: "auto", padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              alignSelf: m.from === "me" ? "flex-end" : "flex-start",
              background: m.from === "me" ? "#1565c0" : "#eee",
              color: m.from === "me" ? "#fff" : "#222",
              padding: "6px 10px",
              borderRadius: 12,
              maxWidth: "75%",
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
            }}
          >
            {m.text}
          </div>
        ))}
        {typing && <div style={{ color: "#777", fontStyle: "italic" }}>typing…</div>}
        <div ref={endRef} />
      </div>
      <div style={{ display: "flex", gap: 6, padding: 8, borderTop: "1px solid #eee" }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          rows={1}
          placeholder="Type a message"
          aria-label="Message"
          style={{ flex: 1, resize: "none" }}
        />
        <button onClick={send} disabled={!text.trim()}>Send</button>
      </div>
    </div>
  );
}
```
> An empty div at the end of the list, scrolled into view whenever messages change, gives auto-scroll with no maths. role="log" with aria-live announces new messages to screen readers, and the reply timer is cleared on unmount.
---
### ❓ 3. Job Board with "Load More" ⭐
```jsx
// Build a job board from a paginated API (mock it):
// - show 6 jobs first, "Load more" adds the next 6
// - show a loading state on the button, and an error with Retry
// - hide "Load more" when there are no more jobs
// - each job shows title, company and how long ago it was posted
```
```jsx
const COMPANIES = ["Swiggy", "Razorpay", "Flipkart", "Zoho", "Infosys", "Freshworks"];
const ROLES = ["Frontend Engineer", "React Developer", "UI Engineer", "Senior Frontend Engineer"];
const ALL_JOBS = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: ROLES[i % ROLES.length],
  company: COMPANIES[i % COMPANIES.length],
  postedHoursAgo: i * 5 + 1,
}));

// mock API: returns { jobs, hasMore }, fails 20% of the time
function fetchJobs(page, size = 6) {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      if (Math.random() < 0.2) return reject(new Error("Server error"));
      const jobs = ALL_JOBS.slice(page * size, (page + 1) * size);
      resolve({ jobs, hasMore: (page + 1) * size < ALL_JOBS.length });
    }, 500)
  );
}

const timeAgo = (h) => (h < 24 ? `${h}h ago` : `${Math.floor(h / 24)}d ago`);

export default function JobBoard() {
  const [jobs, setJobs] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [status, setStatus] = useState("idle"); // idle | loading | error

  const load = useCallback(async (p) => {
    setStatus("loading");
    try {
      const data = await fetchJobs(p);
      setJobs((j) => [...j, ...data.jobs]);
      setHasMore(data.hasMore);
      setPage(p + 1);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load(0);
  }, [load]);

  return (
    <div style={{ maxWidth: 420 }}>
      <h3>Frontend jobs ({jobs.length})</h3>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
        {jobs.map((job) => (
          <li key={job.id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10 }}>
            <strong>{job.title}</strong>
            <div>{job.company} · {timeAgo(job.postedHoursAgo)}</div>
          </li>
        ))}
      </ul>
      {status === "error" && (
        <p role="alert">
          Couldn't load jobs. <button onClick={() => load(page)}>Retry</button>
        </p>
      )}
      {hasMore && status !== "error" && (
        <button onClick={() => load(page)} disabled={status === "loading"}>
          {status === "loading" ? "Loading…" : "Load more"}
        </button>
      )}
      {!hasMore && <p>That's all the jobs.</p>}
    </div>
  );
}
```
> The page number only moves forward after a successful response, so Retry asks for the same page again instead of skipping it. The button is disabled while loading, which stops double-clicks from loading a page twice.
---
### ❓ 4. Image Gallery with Lightbox ⭐
```jsx
// Build an image gallery:
// - grid of thumbnails
// - clicking one opens it large in a lightbox (overlay)
// - Left/Right arrows and buttons move between images, Escape closes
// - show "3 / 8", and lock page scroll while open
```
```jsx
const PHOTOS = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  title: `Photo ${i + 1}`,
  color: `hsl(${i * 45}, 70%, 55%)`,
}));

function Lightbox({ photos, index, onClose, onMove }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // lock background scroll
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, onMove]);

  const photo = photos[index];
  return (
    <div role="dialog" aria-modal="true" aria-label={photo.title} onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.8)", display: "grid", placeItems: "center" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ textAlign: "center", color: "#fff" }}>
        <div style={{ width: 300, height: 200, background: photo.color, borderRadius: 8, display: "grid", placeItems: "center", fontSize: 24 }}>{photo.title}</div>
        <p>{index + 1} / {photos.length}</p>
        <button onClick={() => onMove(-1)} aria-label="Previous photo">‹ Prev</button>{" "}
        <button ref={closeRef} onClick={onClose}>Close</button>{" "}
        <button onClick={() => onMove(1)} aria-label="Next photo">Next ›</button>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [open, setOpen] = useState(null); // index of the open photo, or null

  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((dir) => setOpen((i) => (i + dir + PHOTOS.length) % PHOTOS.length), []);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 80px)", gap: 8 }}>
        {PHOTOS.map((p, i) => (
          <button key={p.id} onClick={() => setOpen(i)} aria-label={`Open ${p.title}`} style={{ height: 80, background: p.color, border: 0, borderRadius: 6, cursor: "pointer" }} />
        ))}
      </div>
      {open !== null && <Lightbox photos={PHOTOS} index={open} onClose={close} onMove={move} />}
    </div>
  );
}
```
> Only the open index is state; null means closed. The lightbox adds its key listener and scroll lock in one effect and undoes both in cleanup. Focus moves to Close when it opens so keyboard users land inside the dialog.
---
### ❓ 5. EMI / Loan Calculator
```jsx
// Build a loan EMI calculator:
// - inputs: loan amount, yearly interest rate (%), tenure in years (use sliders + number inputs)
// - show monthly EMI, total interest and total payment, formatted in rupees
// - EMI = P × r × (1 + r)^n / ((1 + r)^n − 1), where r = monthly rate, n = months
```
```jsx
const inr = (n) => n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function calcEmi(principal, yearlyRate, years) {
  const n = years * 12;
  const r = yearlyRate / 12 / 100;
  if (!principal || !n) return 0;
  if (r === 0) return principal / n; // 0% interest edge case
  const pow = Math.pow(1 + r, n);
  return (principal * r * pow) / (pow - 1);
}

function Slider({ label, value, min, max, step, onChange, suffix }) {
  return (
    <label style={{ display: "block", marginBottom: 12 }}>
      {label}: <strong>{suffix === "₹" ? inr(value) : `${value} ${suffix}`}</strong>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} style={{ width: "100%" }} />
    </label>
  );
}

export default function EmiCalculator() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(9);
  const [years, setYears] = useState(5);

  const emi = calcEmi(amount, rate, years);
  const total = emi * years * 12;

  return (
    <div style={{ maxWidth: 340 }}>
      <Slider label="Loan amount" value={amount} min={10000} max={5000000} step={10000} onChange={setAmount} suffix="₹" />
      <Slider label="Interest rate" value={rate} min={0} max={20} step={0.1} onChange={setRate} suffix="%" />
      <Slider label="Tenure" value={years} min={1} max={30} step={1} onChange={setYears} suffix="years" />
      <p>Monthly EMI: <strong>{inr(Math.round(emi))}</strong></p>
      <p>Total interest: {inr(Math.round(total - amount))}</p>
      <p>Total payment: {inr(Math.round(total))}</p>
    </div>
  );
}
```
> The results are pure calculations from three numbers, so there's no extra state and no useEffect. The 0% rate case is handled separately because the formula would divide by zero. toLocaleString with en-IN formats amounts as ₹5,00,000.
---
### ❓ 6. Poll Widget
```jsx
// Build a poll:
// - question with 4 options; the user can vote once
// - after voting, show results as percentage bars and highlight their choice
// - allow "Change vote"
// - total votes shown below
```
```jsx
const POLL = {
  question: "Which framework do you use most?",
  options: [
    { id: "react", label: "React", votes: 52 },
    { id: "angular", label: "Angular", votes: 18 },
    { id: "vue", label: "Vue", votes: 14 },
    { id: "svelte", label: "Svelte", votes: 6 },
  ],
};

export default function Poll() {
  const [votes, setVotes] = useState(() => Object.fromEntries(POLL.options.map((o) => [o.id, o.votes])));
  const [myVote, setMyVote] = useState(null);
  const [changing, setChanging] = useState(false);

  const vote = (id) => {
    setVotes((v) => {
      const next = { ...v, [id]: v[id] + 1 };
      if (myVote) next[myVote] -= 1; // changing a vote moves it, not adds one
      return next;
    });
    setMyVote(id);
    setChanging(false);
  };

  const total = Object.values(votes).reduce((a, b) => a + b, 0);

  return (
    <fieldset style={{ maxWidth: 340, border: "1px solid #ccc", borderRadius: 10 }}>
      <legend><strong>{POLL.question}</strong></legend>
      {POLL.options.map((o) => {
        const pct = total ? Math.round((votes[o.id] / total) * 100) : 0;
        return myVote && !changing ? (
          <div key={o.id} style={{ margin: "8px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{o.label} {myVote === o.id && "✓"}</span>
              <span>{pct}%</span>
            </div>
            <div style={{ height: 8, background: "#eee", borderRadius: 4 }}>
              <div style={{ width: `${pct}%`, height: "100%", borderRadius: 4, background: myVote === o.id ? "#1565c0" : "#90a4ae" }} />
            </div>
          </div>
        ) : (
          <button key={o.id} onClick={() => vote(o.id)} style={{ display: "block", width: "100%", margin: "6px 0", padding: 8 }}>
            {o.label}
          </button>
        );
      })}
      <p>{total} votes</p>
      {myVote && !changing && <button onClick={() => setChanging(true)}>Change vote</button>}
    </fieldset>
  );
}
```
> Percentages are derived from the vote counts, so they always add up correctly. When a user changes their vote, their old vote is removed in the same update, which keeps the total honest.
---
### 🎯 Interview Questions
- What is list virtualization and when do you need it? → Rendering only the visible rows of a long list inside a full-height spacer. Use it when lists have hundreds or thousands of rows and scrolling or rendering becomes slow.
- How do you auto-scroll a chat to the latest message? → Put a ref on an element after the last message and call scrollIntoView in an effect that runs when messages change. Skip it if the user has scrolled up to read history.
- How do you handle a failed "Load more" request? → Keep the page number unchanged until a request succeeds, show an error with Retry, and disable the button while loading.
- What must a modal or lightbox handle for accessibility? → Move focus into it, close on Escape, trap Tab inside, restore focus to the trigger on close, use role="dialog" with aria-modal, and lock background scroll.
- Why not store EMI or percentages in state? → They are calculated from other state. Storing them adds sync bugs; calculating during render is cheap and always correct.
---
### ✍️ Practice Task
- Support variable row heights in the virtual list.
- In the chat, don't auto-scroll if the user has scrolled up; show a "New messages ↓" button instead.
- Switch the job board to infinite scroll with IntersectionObserver.
- Trap Tab focus inside the lightbox.
