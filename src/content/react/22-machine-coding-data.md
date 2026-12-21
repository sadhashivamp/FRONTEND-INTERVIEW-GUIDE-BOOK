## Machine Coding: Data & State Problems
These problems test how you model data: trees (comments, file explorer), lists with derived views (data table, cart), async search, and multi-step flows. They are the most common "senior" machine coding questions because the state design matters more than the UI.
---
### ❓ 1. Autocomplete / Typeahead ⭐
```jsx
// Build a search box with suggestions:
// - fetch suggestions as the user types (debounce 300 ms, mock the API)
// - show "Loading…", "No results" and error states
// - highlight the matching part of each suggestion
// - Up/Down moves through suggestions, Enter selects, Escape closes
// - ignore responses from older queries (no flicker of stale results)
```
```jsx
const FRUITS = ["Apple", "Apricot", "Avocado", "Banana", "Blackberry", "Blueberry", "Cherry", "Coconut", "Grape", "Guava", "Mango", "Orange", "Papaya", "Pineapple", "Watermelon"];

// mock API: random delay so old answers can arrive late
function searchApi(q) {
  return new Promise((resolve) =>
    setTimeout(() => resolve(FRUITS.filter((f) => f.toLowerCase().includes(q.toLowerCase()))), 200 + Math.random() * 400)
  );
}

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function Highlight({ text, query }) {
  const i = text.toLowerCase().indexOf(query.toLowerCase());
  if (i === -1 || !query) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  );
}

export default function Autocomplete() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const debounced = useDebounce(query, 300);

  useEffect(() => {
    if (!debounced.trim()) {
      setResults([]);
      setStatus("idle");
      return;
    }
    let ignore = false; // drops responses for older queries
    setStatus("loading");
    searchApi(debounced)
      .then((data) => {
        if (ignore) return;
        setResults(data);
        setActive(-1);
        setStatus("done");
      })
      .catch(() => !ignore && setStatus("error"));
    return () => {
      ignore = true;
    };
  }, [debounced]);

  const pick = (value) => {
    setSelected(value);
    setQuery(value);
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter" && active >= 0) pick(results[active]);
    if (e.key === "Escape") setOpen(false);
  };

  return (
    <div style={{ width: 280 }}>
      <input
        value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
        onKeyDown={handleKeyDown}
        placeholder="Search fruits"
        role="combobox"
        aria-expanded={open}
        aria-autocomplete="list"
        style={{ width: "100%", padding: 8 }}
      />
      {open && query && (
        <ul role="listbox" style={{ listStyle: "none", margin: 0, padding: 0, border: "1px solid #ccc" }}>
          {status === "loading" && <li style={{ padding: 8 }}>Loading…</li>}
          {status === "error" && <li style={{ padding: 8 }}>Something went wrong</li>}
          {status === "done" && results.length === 0 && <li style={{ padding: 8 }}>No results</li>}
          {status === "done" &&
            results.map((r, i) => (
              <li
                key={r}
                role="option"
                aria-selected={i === active}
                onMouseDown={() => pick(r)}
                onMouseEnter={() => setActive(i)}
                style={{ padding: 8, cursor: "pointer", background: i === active ? "#e3f2fd" : "#fff" }}
              >
                <Highlight text={r} query={debounced} />
              </li>
            ))}
        </ul>
      )}
      {selected && <p>You picked: {selected}</p>}
    </div>
  );
}
```
> Debouncing limits API calls while typing, and the ignore flag in the effect cleanup throws away answers for old queries, so a slow "ap" response can't overwrite "apr". Status as one string makes loading, error and empty states impossible to mix up.
---
### ❓ 2. Nested Comments ⭐
```jsx
// Build a comment section like Reddit:
// - comments can have replies, replies can have replies (any depth)
// - "Reply" opens an input under that comment
// - add a new top-level comment
// - delete a comment (its replies go too)
```
```jsx
const initialComments = [
  { id: 1, text: "Great article!", replies: [{ id: 2, text: "Agreed, very clear.", replies: [] }] },
  { id: 3, text: "Can you add an example with useReducer?", replies: [] },
];

// pure helpers that return new trees (never mutate)
function addReply(list, parentId, reply) {
  return list.map((c) =>
    c.id === parentId ? { ...c, replies: [...c.replies, reply] } : { ...c, replies: addReply(c.replies, parentId, reply) }
  );
}
function removeComment(list, id) {
  return list.filter((c) => c.id !== id).map((c) => ({ ...c, replies: removeComment(c.replies, id) }));
}

function Comment({ comment, onReply, onDelete }) {
  const [replying, setReplying] = useState(false);
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onReply(comment.id, text.trim());
    setText("");
    setReplying(false);
  };

  return (
    <li style={{ marginTop: 8 }}>
      <div>{comment.text}</div>
      <button onClick={() => setReplying((r) => !r)}>Reply</button>{" "}
      <button onClick={() => onDelete(comment.id)}>Delete</button>
      {replying && (
        <form onSubmit={submit}>
          <input value={text} onChange={(e) => setText(e.target.value)} autoFocus placeholder="Write a reply" />
          <button type="submit">Post</button>
        </form>
      )}
      {comment.replies.length > 0 && (
        <ul style={{ borderLeft: "2px solid #ddd", paddingLeft: 16 }}>
          {comment.replies.map((r) => (
            <Comment key={r.id} comment={r} onReply={onReply} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Comments() {
  const [comments, setComments] = useState(initialComments);
  const [text, setText] = useState("");
  const newId = () => Date.now() + Math.random();

  const handleReply = (parentId, replyText) =>
    setComments((c) => addReply(c, parentId, { id: newId(), text: replyText, replies: [] }));
  const handleDelete = (id) => setComments((c) => removeComment(c, id));

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          setComments((c) => [...c, { id: newId(), text: text.trim(), replies: [] }]);
          setText("");
        }}
      >
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment" />
        <button type="submit">Comment</button>
      </form>
      <ul style={{ paddingLeft: 0, listStyle: "none" }}>
        {comments.map((c) => (
          <Comment key={c.id} comment={c} onReply={handleReply} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
}
```
> A component that renders itself for replies handles any depth. The tree update functions are recursive and return new objects, so React sees the change. For very large threads, a flat map of id → comment with parentId is faster to update.
---
### ❓ 3. File Explorer (Folder Tree) ⭐
```jsx
// Build a file explorer:
// - folders can be expanded/collapsed, files can't
// - show 📁 / 📂 for folders and 📄 for files
// - "+ File" and "+ Folder" add a new item inside a folder
// - items keep their nesting at any depth
```
```jsx
const initialTree = {
  id: "root", name: "my-app", isFolder: true,
  children: [
    { id: "src", name: "src", isFolder: true, children: [
      { id: "app", name: "App.jsx", isFolder: false },
      { id: "comp", name: "components", isFolder: true, children: [{ id: "btn", name: "Button.jsx", isFolder: false }] },
    ] },
    { id: "pkg", name: "package.json", isFolder: false },
  ],
};

function insertNode(node, folderId, item) {
  if (node.id === folderId) return { ...node, children: [...node.children, item] };
  if (!node.isFolder) return node;
  return { ...node, children: node.children.map((child) => insertNode(child, folderId, item)) };
}

function Node({ node, onAdd, depth = 0 }) {
  const [open, setOpen] = useState(depth === 0);

  if (!node.isFolder) return <div style={{ paddingLeft: depth * 16 }}>📄 {node.name}</div>;

  const add = (isFolder) => {
    const name = prompt(isFolder ? "Folder name" : "File name");
    if (!name?.trim()) return;
    onAdd(node.id, { id: Date.now().toString(), name: name.trim(), isFolder, ...(isFolder ? { children: [] } : {}) });
    setOpen(true);
  };

  return (
    <div>
      <div style={{ paddingLeft: depth * 16, display: "flex", gap: 6, alignItems: "center" }}>
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open} style={{ border: 0, background: "none", cursor: "pointer" }}>
          {open ? "📂" : "📁"} {node.name}
        </button>
        <button onClick={() => add(false)}>+ File</button>
        <button onClick={() => add(true)}>+ Folder</button>
      </div>
      {open && node.children.map((child) => <Node key={child.id} node={child} onAdd={onAdd} depth={depth + 1} />)}
    </div>
  );
}

export default function FileExplorer() {
  const [tree, setTree] = useState(initialTree);
  const handleAdd = (folderId, item) => setTree((t) => insertNode(t, folderId, item));
  return <Node node={tree} onAdd={handleAdd} />;
}
```
> The same recursive pattern as nested comments: a Node renders its children with depth + 1, and insertNode copies only the path down to the changed folder. Open/closed state lives in each Node because nothing else needs it.
---
### ❓ 4. Data Table: Sort, Search, Paginate ⭐
```jsx
// Build a users table:
// - search box filters by name or city
// - click a column header to sort; click again to reverse
// - show 5 rows per page with Prev / Next and "Page 1 of 3"
// - searching goes back to page 1
```
```jsx
const USERS = [
  { id: 1, name: "Anita", city: "Hyderabad", age: 29 },
  { id: 2, name: "Ravi", city: "Pune", age: 34 },
  { id: 3, name: "Divya", city: "Chennai", age: 25 },
  { id: 4, name: "Kiran", city: "Hyderabad", age: 41 },
  { id: 5, name: "Meena", city: "Bengaluru", age: 31 },
  { id: 6, name: "Arjun", city: "Delhi", age: 27 },
  { id: 7, name: "Sita", city: "Pune", age: 38 },
  { id: 8, name: "Rahul", city: "Bengaluru", age: 23 },
  { id: 9, name: "Priya", city: "Chennai", age: 30 },
  { id: 10, name: "Vikram", city: "Delhi", age: 45 },
  { id: 11, name: "Lakshmi", city: "Hyderabad", age: 36 },
];
const PAGE_SIZE = 5;

export default function UsersTable() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ key: "name", dir: "asc" });
  const [page, setPage] = useState(1);

  // everything below is derived from state, so it can never go out of sync
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return USERS.filter((u) => u.name.toLowerCase().includes(q) || u.city.toLowerCase().includes(q));
  }, [search]);

  const sorted = useMemo(() => {
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => (a[sort.key] > b[sort.key] ? dir : a[sort.key] < b[sort.key] ? -dir : 0));
  }, [filtered, sort]);

  const pages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const rows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (key) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" }));

  const header = (key, label) => (
    <th aria-sort={sort.key === key ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
      <button onClick={() => toggleSort(key)}>
        {label} {sort.key === key ? (sort.dir === "asc" ? "▲" : "▼") : ""}
      </button>
    </th>
  );

  return (
    <div>
      <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search name or city" />
      <table style={{ marginTop: 8, borderCollapse: "collapse" }}>
        <thead>
          <tr>{header("name", "Name")}{header("city", "City")}{header("age", "Age")}</tr>
        </thead>
        <tbody>
          {rows.map((u) => (
            <tr key={u.id}><td>{u.name}</td><td>{u.city}</td><td>{u.age}</td></tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={3}>No users found</td></tr>}
        </tbody>
      </table>
      <div style={{ marginTop: 8, display: "flex", gap: 8, alignItems: "center" }}>
        <button onClick={() => setPage((p) => p - 1)} disabled={page === 1}>Prev</button>
        <span>Page {page} of {pages}</span>
        <button onClick={() => setPage((p) => p + 1)} disabled={page === pages}>Next</button>
      </div>
    </div>
  );
}
```
> Only search, sort and page are state; the filtered, sorted and paged rows are derived with useMemo in a clear pipeline. Resetting to page 1 on search avoids showing an empty page 3 of a 1-page result.
---
### ❓ 5. Shopping Cart ⭐
```jsx
// Build a product list with a cart:
// - "Add to cart" adds an item or increases its quantity
// - + / − buttons change quantity; reaching 0 removes it
// - show the item count and total price
// - apply coupon "SAVE10" for 10% off
```
```jsx
const PRODUCTS = [
  { id: 1, name: "Notebook", price: 120 },
  { id: 2, name: "Pen pack", price: 60 },
  { id: 3, name: "Backpack", price: 1499 },
];

function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const qty = (state[action.id] ?? 0) + 1;
      return { ...state, [action.id]: qty };
    }
    case "decrease": {
      const qty = (state[action.id] ?? 0) - 1;
      const next = { ...state };
      if (qty <= 0) delete next[action.id];
      else next[action.id] = qty;
      return next;
    }
    case "clear":
      return {};
    default:
      return state;
  }
}

export default function Shop() {
  const [cart, dispatch] = useReducer(cartReducer, {}); // { productId: quantity }
  const [coupon, setCoupon] = useState("");

  const items = PRODUCTS.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);
  const discount = coupon.trim().toUpperCase() === "SAVE10" ? Math.round(subtotal * 0.1) : 0;

  return (
    <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
      <ul>
        {PRODUCTS.map((p) => (
          <li key={p.id} style={{ marginBottom: 8 }}>
            {p.name} ₹{p.price} <button onClick={() => dispatch({ type: "add", id: p.id })}>Add to cart</button>
          </li>
        ))}
      </ul>
      <div>
        <h3>Cart ({count})</h3>
        {items.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          items.map((i) => (
            <div key={i.id}>
              {i.name}{" "}
              <button onClick={() => dispatch({ type: "decrease", id: i.id })} aria-label={`Remove one ${i.name}`}>−</button>{" "}
              {i.qty}{" "}
              <button onClick={() => dispatch({ type: "add", id: i.id })} aria-label={`Add one ${i.name}`}>+</button>{" "}
              ₹{i.qty * i.price}
            </div>
          ))
        )}
        <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" style={{ marginTop: 8 }} />
        <p>Subtotal: ₹{subtotal}</p>
        {discount > 0 && <p>Discount: −₹{discount}</p>}
        <strong>Total: ₹{subtotal - discount}</strong>
      </div>
    </div>
  );
}
```
> The cart stores only id → quantity; names, prices, count and totals are derived, so a price change in the product list updates the cart automatically. useReducer keeps all cart rules in one pure function that is easy to test.
---
### ❓ 6. Multi-Step Form (Wizard) ⭐
```jsx
// Build a 3-step signup form:
// - Step 1: name and email, Step 2: address, Step 3: review and submit
// - Next validates the current step and shows errors
// - Back keeps what was typed
// - show "Step 2 of 3" and a progress indicator
```
```jsx
const STEPS = ["Account", "Address", "Review"];

function validate(step, data) {
  const errors = {};
  if (step === 0) {
    if (!data.name.trim()) errors.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = "Enter a valid email";
  }
  if (step === 1) {
    if (!data.city.trim()) errors.city = "City is required";
    if (!/^\d{6}$/.test(data.pin)) errors.pin = "PIN code must be 6 digits";
  }
  return errors;
}

function Field({ label, name, data, errors, onChange }) {
  return (
    <label style={{ display: "block", marginBottom: 10 }}>
      {label}
      <br />
      <input name={name} value={data[name]} onChange={onChange} aria-invalid={!!errors[name]} />
      {errors[name] && <span style={{ color: "#c62828", display: "block" }}>{errors[name]}</span>}
    </label>
  );
}

export default function SignupWizard() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ name: "", email: "", city: "", pin: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const onChange = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }));

  const next = () => {
    const errs = validate(step, data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setStep((s) => s + 1);
  };

  if (done) return <p>🎉 Account created for {data.name}!</p>;

  const props = { data, errors, onChange };
  return (
    <div style={{ maxWidth: 320 }}>
      <p>Step {step + 1} of {STEPS.length}: <strong>{STEPS[step]}</strong></p>
      <progress value={step + 1} max={STEPS.length} style={{ width: "100%" }} />
      {step === 0 && (<><Field label="Name" name="name" {...props} /><Field label="Email" name="email" {...props} /></>)}
      {step === 1 && (<><Field label="City" name="city" {...props} /><Field label="PIN code" name="pin" {...props} /></>)}
      {step === 2 && (
        <ul>{Object.entries(data).map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>
      )}
      <div style={{ display: "flex", gap: 8 }}>
        {step > 0 && <button onClick={() => setStep((s) => s - 1)}>Back</button>}
        {step < STEPS.length - 1 ? <button onClick={next}>Next</button> : <button onClick={() => setDone(true)}>Submit</button>}
      </div>
    </div>
  );
}
```
> All steps share one data object in the parent, so Back never loses input. Validation is a pure function per step, which keeps the component small and makes the rules easy to test or reuse on the server.
---
### ❓ 7. Kanban Board (Drag and Drop)
```jsx
// Build a Kanban board:
// - three columns: To do, In progress, Done
// - drag a card to another column to move it (use the HTML5 drag and drop API)
// - add a new card to "To do"
// - show the number of cards in each column
```
```jsx
const COLUMNS = ["To do", "In progress", "Done"];

export default function Kanban() {
  const [cards, setCards] = useState([
    { id: 1, title: "Design login page", column: "To do" },
    { id: 2, title: "Build API client", column: "In progress" },
    { id: 3, title: "Set up CI", column: "Done" },
  ]);
  const [dragId, setDragId] = useState(null);
  const [over, setOver] = useState(null);
  const [text, setText] = useState("");

  const moveTo = (column) => {
    setCards((cs) => cs.map((c) => (c.id === dragId ? { ...c, column } : c)));
    setDragId(null);
    setOver(null);
  };

  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setCards((cs) => [...cs, { id: Date.now(), title: text.trim(), column: "To do" }]); setText(""); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" />
        <button type="submit">Add</button>
      </form>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 12 }}>
        {COLUMNS.map((col) => {
          const list = cards.filter((c) => c.column === col);
          return (
            <section
              key={col}
              onDragOver={(e) => { e.preventDefault(); setOver(col); }}
              onDragLeave={() => setOver(null)}
              onDrop={() => moveTo(col)}
              style={{ minHeight: 160, padding: 8, borderRadius: 8, background: over === col ? "#e3f2fd" : "#f4f4f4" }}
            >
              <h4 style={{ margin: "0 0 8px" }}>{col} ({list.length})</h4>
              {list.map((c) => (
                <div
                  key={c.id}
                  draggable
                  onDragStart={() => setDragId(c.id)}
                  onDragEnd={() => setOver(null)}
                  style={{ padding: 8, marginBottom: 6, background: "#fff", borderRadius: 6, cursor: "grab", opacity: dragId === c.id ? 0.5 : 1 }}
                >
                  {c.title}
                </div>
              ))}
            </section>
          );
        })}
      </div>
    </div>
  );
}
```
> Cards are one flat array with a column field, so moving a card is a single map update and the columns are just filters. onDragOver must call preventDefault, otherwise the browser won't allow the drop. A follow-up is keyboard moving (for accessibility), since HTML5 drag and drop doesn't work with the keyboard or on most phones.
---
### 🎯 Interview Questions
- How do you prevent an old search response from replacing a newer one? → In the effect, set a local ignore flag (or check a request id) and flip it in the cleanup; when an old promise resolves, skip setState. AbortController can also cancel the fetch itself.
- Why is the cart stored as id → quantity instead of full product objects? → So product data has one source of truth. Prices and names are looked up when rendering, and totals are derived, so nothing goes stale.
- Nested vs flat data for comments: which do you pick? → Nested is simple to render recursively. A flat map with parentId is faster to update and easier to sync with an API, so it wins for large threads.
- Why use useMemo in the data table? → Filtering and sorting run on every render otherwise. useMemo recomputes only when the data, search or sort changes. For small lists it is optional.
- How would you make the Kanban board work on phones? → Use pointer events (or a small library like dnd-kit) instead of HTML5 drag and drop, and add buttons or a keyboard shortcut to move cards between columns.
---
### ✍️ Practice Task
- Add "Edit" to nested comments, and save the comments in localStorage.
- Add delete and rename to the file explorer.
- Make the data table load users from an API with loading and error states.
- Let Kanban cards be reordered inside the same column.
