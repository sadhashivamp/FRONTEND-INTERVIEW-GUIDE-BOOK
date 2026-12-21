## Machine Coding Round: How to Crack It ⭐
In a machine coding round you build a small, working feature in React in 45–90 minutes, usually from scratch, while the interviewer watches or reviews it later. Product companies (Flipkart, Swiggy, Razorpay, Atlassian, Uber) and many service-company senior rounds use it. This topic explains what interviewers check and gives a step-by-step plan. The next 6 topics have 41 of the most asked problems (classics, UI components, data and state, games, forms, and real apps), each with a full solution you can run in the React editor.
---
### 🔹 What the Round Looks Like ⭐
> A machine coding round is a practical test: you get a problem like "build an autocomplete" or "build tic-tac-toe", a fixed time, and you must deliver working, readable code. A working simple version beats a half-built fancy one.
- **Time:** usually 60 minutes for the main problem, sometimes 90 minutes with follow-ups.
- **Setup:** CodeSandbox, StackBlitz, your own laptop, or a blank editor with React already set up.
- **Allowed:** plain React and CSS. Libraries like Redux, MUI or lodash are usually not allowed unless they say so.
- **Follow-ups:** after it works, the interviewer adds a twist: keyboard support, an API instead of fake data, performance for 10,000 rows, or tests.
---
### 🔹 What Interviewers Score ⭐
> Interviewers score working features first, then code quality, state design, edge cases and how you communicate. Pixel-perfect styling is rarely scored.

| Area | What they look for |
|---|---|
| Working features | Every requirement works; no crashes on empty or wrong input |
| State design | Minimal state, values derived instead of copied, immutable updates |
| Component structure | Small components with clear props, not one 300-line component |
| Edge cases | Empty list, loading, error, very long text, fast clicks, double submit |
| Accessibility | Real buttons and labels, keyboard support, focus handling, aria where needed |
| Communication | You explain choices and trade-offs while coding |
| Extensibility | Adding the follow-up feature doesn't need a rewrite |
---
### 🔹 A 60-Minute Plan ⭐
> Spend the first 5–10 minutes understanding and planning, about 35 minutes building the core, and the last 10–15 minutes on edge cases, cleanup and explaining. Never start typing before you know the state shape.
```text
0–5 min    Read, ask questions, repeat the requirements back
5–10 min   Draw components, decide state and where it lives
10–45 min  Build the core: render data → add interactions → derived values
45–55 min  Edge cases, empty/loading/error states, keyboard, basic styles
55–60 min  Clean up names, remove console.logs, walk the interviewer through it
```
---
### 🔹 Questions to Ask Before Coding
> Asking good questions shows seniority and stops you building the wrong thing. Ask about data, scale, interactions and limits, then write the answers as comments at the top of your file.
- Where does the data come from: hard-coded, a given API, or should I mock it?
- How big can the data get (10 items or 10,000)?
- What should happen on empty input, errors, and while loading?
- Is keyboard support or mobile layout required?
- Can I use any libraries? Should I write tests?
- Should state persist on refresh (localStorage)?
---
### 🔹 Designing State ⭐
> Keep the smallest state that can describe the UI, and calculate everything else during render. If a value can be computed from other state or props, it is derived and should not be stored in useState.
```jsx
// ❌ Copies that can go out of sync
const [todos, setTodos] = useState([]);
const [doneCount, setDoneCount] = useState(0);

// ✅ One source of truth, derived value
const [todos, setTodos] = useState([]);
const doneCount = todos.filter((t) => t.done).length;
```
- Store ids, not whole objects, for "selected" or "active" items: `activeId` instead of `activeItem`.
- Lift state to the closest common parent of the components that need it.
- Use `useReducer` when there are many related updates (board games, carts, forms with steps).
- Always update immutably: spread arrays and objects, never `push` or mutate state.
---
### 🔹 Component Structure
> Split the feature into small components with one job each: a container that owns the state, and presentational children that receive props and call callbacks.
```text
<Autocomplete>            owns query, results, activeIndex
  ├── <SearchInput>       controlled input, keyboard handlers
  ├── <ResultsList>       renders items, highlights the active one
  │     └── <ResultItem>  one row, highlights the matching text
  └── <Status>            loading / error / "no results"
```
---
### 🔹 Edge Cases Checklist ⭐
> Edge cases are where most candidates lose marks. Go through this list before saying "done".
- Empty data and empty input (show a message, don't crash).
- Loading and error states for anything async.
- Fast repeated clicks or typing (debounce, disable buttons, ignore stale responses).
- Cleanup of timers, intervals, event listeners and observers in useEffect.
- Very long text (wrap or truncate) and many items (pagination or virtualisation).
- Keyboard: Enter submits, Escape closes, arrows move, Tab order makes sense.
- Unique and stable `key` props (ids, not array indexes, when items move or get deleted).
---
### 🔹 Common Mistakes
> These mistakes show up in almost every failed round. Avoid them and you are already above average.
- Starting with styling before anything works.
- Storing derived values in state and forgetting to update them.
- Mutating state (`arr.push`, `obj.x = 1`) and wondering why the UI doesn't update.
- Missing `useEffect` cleanup, causing memory leaks or double timers.
- Using `div` with `onClick` instead of `button`, so the keyboard can't reach it.
- Staying silent: the interviewer can't give credit for thinking they don't hear.
---
### 🎯 Interview Questions
- How do you decide what goes in state? → Store only what you can't calculate. Anything that can be derived from props or other state is computed during render, so it can never go out of sync.
- Why not use the array index as a key in a todo list? → When items are added, removed or reordered, indexes shift, so React matches the wrong elements and can keep the wrong input values or animations. Use a stable id.
- When do you choose useReducer over useState? → When several values change together or the next state depends on the action type, like a board game, a cart or a multi-step form. It keeps update logic in one testable function.
- How do you avoid a stale API response overwriting a newer one in a search box? → Ignore old responses with a flag or request id in the effect cleanup, or cancel them with AbortController.
- How would you make a list of 10,000 rows fast? → Paginate or virtualise it (render only visible rows), memoise row components, and keep keys stable.
- What do you do in the last 10 minutes of the round? → Check edge cases, remove console.logs, clean up names, and walk the interviewer through the structure and the trade-offs I made.
---
### ✍️ Practice Task
- Pick any problem from the next topics, set a 45-minute timer, and build it without looking at the solution.
- Before coding, write the state shape and component tree as comments.
- After it works, add one follow-up yourself: keyboard support, localStorage, or an error state.
