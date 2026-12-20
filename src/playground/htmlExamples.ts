import type { Example } from './LivePlayground'

export const HTML_STARTER: Example = {
  name: 'Starter: card with a button',
  files: {
    'index.html': `<main class="card">
  <h1>Hello, HTML!</h1>
  <p>You clicked <strong id="count">0</strong> times.</p>
  <button id="btn">Click me</button>
</main>
`,
    'styles.css': `body {
  font-family: system-ui, sans-serif;
  padding: 24px;
  background: #fffbe6;
}

.card {
  max-width: 360px;
  padding: 20px;
  border: 2px solid #141414;
  border-radius: 12px;
  background: #ffdd1f;
}

button {
  padding: 8px 16px;
  border: 2px solid #141414;
  border-radius: 8px;
  background: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
`,
    'script.js': `const btn = document.querySelector("#btn");
const count = document.querySelector("#count");
let clicks = 0;

btn.addEventListener("click", () => {
  clicks++;
  count.textContent = clicks;
  console.log("clicked", clicks);
});
`,
  },
}

export const HTML_EXAMPLES: Example[] = [
  HTML_STARTER,
  {
    name: 'Flexbox: navbar and cards',
    files: {
      'index.html': `<nav class="nav">
  <span class="logo">Shop</span>
  <ul class="links">
    <li><a href="#">Home</a></li>
    <li><a href="#">Products</a></li>
    <li><a href="#">Cart</a></li>
  </ul>
</nav>

<section class="cards">
  <article class="card">Card 1</article>
  <article class="card">Card 2 has more text so it is taller than the others</article>
  <article class="card">Card 3</article>
</section>
`,
      'styles.css': `body { margin: 0; font-family: system-ui, sans-serif; }

.nav {
  display: flex;
  justify-content: space-between; /* logo left, links right */
  align-items: center;
  padding: 12px 20px;
  background: #141414;
  color: #ffdd1f;
}

.links {
  display: flex;
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.links a { color: #fff; text-decoration: none; }

.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 20px;
}

.card {
  flex: 1 1 160px; /* grow, shrink, start at 160px */
  padding: 16px;
  border: 2px solid #141414;
  border-radius: 10px;
  background: #ffdd1f;
}
`,
      'script.js': '',
    },
  },
  {
    name: 'Grid: responsive gallery',
    files: {
      'index.html': `<div class="gallery">
  <div class="tile big">1</div>
  <div class="tile">2</div>
  <div class="tile">3</div>
  <div class="tile">4</div>
  <div class="tile">5</div>
  <div class="tile">6</div>
</div>
<p>Resize the preview: the columns change without any media query.</p>
`,
      'styles.css': `body { font-family: system-ui, sans-serif; padding: 16px; }

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  grid-auto-rows: 100px;
  gap: 12px;
}

.tile {
  display: grid;
  place-items: center; /* centre the number */
  border-radius: 10px;
  background: #ffdd1f;
  border: 2px solid #141414;
  font-size: 24px;
  font-weight: 700;
}

.big {
  grid-column: span 2;
  grid-row: span 2;
}
`,
      'script.js': '',
    },
  },
  {
    name: 'Center a div (4 ways)',
    files: {
      'index.html': `<div class="box flex"><div class="dot">flex</div></div>
<div class="box grid"><div class="dot">grid</div></div>
<div class="box absolute"><div class="dot">absolute</div></div>
<div class="box margin"><div class="dot">margin</div></div>
`,
      'styles.css': `body { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 12px; font-family: system-ui, sans-serif; }

.box { height: 140px; border: 2px dashed #141414; border-radius: 10px; }
.dot { width: 90px; padding: 10px; background: #ffdd1f; border: 2px solid #141414; border-radius: 8px; text-align: center; }

/* 1. Flexbox */
.flex { display: flex; justify-content: center; align-items: center; }

/* 2. Grid */
.grid { display: grid; place-items: center; }

/* 3. Absolute + transform */
.absolute { position: relative; }
.absolute .dot { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }

/* 4. margin: auto (horizontal only, unless the parent is flex or grid) */
.margin .dot { margin: 50px auto 0; }
`,
      'script.js': '',
    },
  },
  {
    name: 'Form validation',
    files: {
      'index.html': `<form id="signup" novalidate>
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required placeholder="you@example.com" />

  <label for="pwd">Password (8+ characters)</label>
  <input id="pwd" name="pwd" type="password" required minlength="8" />

  <p id="error" role="alert"></p>
  <button type="submit">Sign up</button>
</form>
`,
      'styles.css': `body { font-family: system-ui, sans-serif; padding: 20px; }
form { display: grid; gap: 8px; max-width: 320px; }
input { padding: 8px 10px; border: 2px solid #141414; border-radius: 8px; font: inherit; }
input:invalid:not(:placeholder-shown) { border-color: #b42318; }
button { padding: 10px; border: 2px solid #141414; border-radius: 8px; background: #ffdd1f; font-weight: 700; cursor: pointer; }
#error { color: #b42318; min-height: 1.2em; margin: 0; }
`,
      'script.js': `const form = document.querySelector("#signup");
const error = document.querySelector("#error");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page from reloading

  if (!form.checkValidity()) {
    const firstBad = form.querySelector(":invalid");
    error.textContent = firstBad.validationMessage;
    firstBad.focus();
    return;
  }

  error.textContent = "";
  const data = Object.fromEntries(new FormData(form));
  console.log("submitted", data);
});
`,
    },
  },
  {
    name: 'DOM: todo list (vanilla JS)',
    files: {
      'index.html': `<h2>Todos</h2>
<form id="add">
  <input id="text" placeholder="Add a task" />
  <button>Add</button>
</form>
<ul id="list"></ul>
`,
      'styles.css': `body { font-family: system-ui, sans-serif; padding: 20px; }
input { padding: 8px; border: 2px solid #141414; border-radius: 8px; }
button { padding: 8px 12px; border: 2px solid #141414; border-radius: 8px; background: #ffdd1f; cursor: pointer; }
li { margin: 6px 0; }
.done span { text-decoration: line-through; opacity: 0.6; }
`,
      'script.js': `const form = document.querySelector("#add");
const input = document.querySelector("#text");
const list = document.querySelector("#list");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text; // textContent, not innerHTML: safe from XSS
  const del = document.createElement("button");
  del.textContent = "✕";
  del.dataset.action = "delete";

  li.append(span, " ", del);
  list.append(li);
  input.value = "";
});

// Event delegation: one listener on the list handles every item
list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  if (e.target.dataset.action === "delete") li.remove();
  else li.classList.toggle("done");
});
`,
    },
  },
  {
    name: 'Event bubbling and capturing',
    files: {
      'index.html': `<div id="outer">outer
  <div id="middle">middle
    <button id="inner">Click me</button>
  </div>
</div>
`,
      'styles.css': `body { font-family: system-ui, sans-serif; padding: 20px; }
div { padding: 16px; border: 2px solid #141414; border-radius: 10px; margin-top: 8px; }
#outer { background: #fff3a6; }
#middle { background: #ffdd1f; }
button { padding: 8px 12px; }
`,
      'script.js': `for (const id of ["outer", "middle", "inner"]) {
  const el = document.getElementById(id);
  el.addEventListener("click", () => console.log("capture:", id), true); // capturing phase
  el.addEventListener("click", () => console.log("bubble:", id)); // bubbling phase
}

// Try: add e.stopPropagation() inside the middle bubble listener and click again.
`,
    },
  },
  {
    name: 'Fetch and render (async/await)',
    files: {
      'index.html': `<h2>Users</h2>
<p id="status">Loading…</p>
<ul id="users"></ul>
`,
      'styles.css': `body { font-family: system-ui, sans-serif; padding: 20px; }`,
      'script.js': `// A fake API so this works offline. Swap in fetch("https://jsonplaceholder.typicode.com/users") if you're online.
function fakeFetch() {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ ok: true, json: async () => [{ name: "Anita" }, { name: "Ravi" }, { name: "Divya" }] }), 700)
  );
}

async function loadUsers() {
  const status = document.querySelector("#status");
  try {
    const res = await fakeFetch();
    if (!res.ok) throw new Error("Request failed");
    const users = await res.json();
    document.querySelector("#users").innerHTML = users.map((u) => \`<li>\${u.name}</li>\`).join("");
    status.textContent = \`Loaded \${users.length} users\`;
  } catch (err) {
    status.textContent = "Error: " + err.message;
  }
}

loadUsers();
`,
    },
  },
  {
    name: 'Transitions and animation',
    files: {
      'index.html': `<button class="grow">Hover me</button>
<div class="spinner" aria-label="Loading"></div>
`,
      'styles.css': `body { display: flex; gap: 40px; align-items: center; padding: 40px; font-family: system-ui, sans-serif; }

.grow {
  padding: 12px 20px;
  border: 2px solid #141414;
  border-radius: 10px;
  background: #ffdd1f;
  font-weight: 700;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.grow:hover { transform: translateY(-3px) scale(1.05); box-shadow: 0 6px 0 #141414; }

.spinner {
  width: 40px;
  height: 40px;
  border: 5px solid #fff3a6;
  border-top-color: #141414;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

@media (prefers-reduced-motion: reduce) {
  .spinner { animation-duration: 3s; }
}
`,
      'script.js': '',
    },
  },
]
