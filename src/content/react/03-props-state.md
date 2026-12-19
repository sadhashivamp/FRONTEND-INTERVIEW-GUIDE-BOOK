## Props & State ⭐
Props and state are the two kinds of data in React. Props come from outside the component; state lives inside it. When either changes, React re-renders the component.
---
### 🔹 Props
> Props (properties) are read-only inputs passed from a parent component to a child component, like function arguments. A child must never change its props.
```jsx
function ProductCard({ title, price, onAdd }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>₹{price}</p>
      <button onClick={onAdd}>Add</button>
    </div>
  );
}

<ProductCard title="Shoes" price={999} onAdd={() => addToCart(1)} />
```
---
### 🔹 Default Props & children
```jsx
function Button({ variant = "primary", children }) {
  return <button className={variant}>{children}</button>;
}
<Button>Save</Button>
```
---
### 🔹 State
> State is data that a component owns and manages itself, which can change over time (because of user actions or API responses). Updating state with its setter tells React to re-render the component.
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count}</button>;
}
```
---
### ⚖️ Props vs State ⭐
| | Props | State |
| Owned by | Parent | The component itself |
| Can change inside the component | ❌ Read-only | ✅ With setter |
| Purpose | Configure a child | Remember changing data |
| Causes re-render | When parent passes new props | When updated |
---
### 🔹 useState
> useState returns an array with the current state value and a setter function. The initial value is used only on the first render.
```jsx
const [user, setUser] = useState(null);
const [items, setItems] = useState(() => loadFromStorage()); // lazy initial value
```
---
### 🔹 State Updates Are Async & Batched ⭐
> setState does not change the value immediately. React schedules the update and batches multiple updates into one re-render. Use the functional updater when the new value depends on the old value.
```jsx
setCount(count + 1);
setCount(count + 1); // ❌ still +1 total (same old value)

setCount((c) => c + 1);
setCount((c) => c + 1); // ✅ +2
```
---
### 🔹 Immutability ⭐
> State must be treated as immutable: never change objects or arrays directly. Create new copies, otherwise React may not detect the change.
```jsx
// ❌ Mutation
user.name = "B"; setUser(user);
items.push(newItem); setItems(items);

// ✅ New copies
setUser({ ...user, name: "B" });
setItems([...items, newItem]);
setItems(items.filter((i) => i.id !== id));
setItems(items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));
```
---
### 🔹 One-Way Data Flow
> In React, data flows down from parent to child through props. Children send information up by calling functions passed as props.
---
### 🔹 Lifting State Up ⭐
> When two sibling components need the same data, move the state to their closest common parent and pass it down as props.
```jsx
function Shop() {
  const [cart, setCart] = useState([]);
  return (
    <>
      <ProductList onAdd={(p) => setCart([...cart, p])} />
      <CartSummary items={cart} />
    </>
  );
}
```
---
### 🔹 Derived State
> Don't store values in state that can be calculated from other state or props; calculate them during render.
```jsx
const total = cart.reduce((s, i) => s + i.price, 0); // ✅ no extra state
```
---
### 🔹 State Is Tied to Position & Resetting with key ⭐
> React keeps a component's state as long as the same component stays at the same place in the tree. Changing its key tells React it is a different component, so the old state is thrown away and a fresh one is created. Use this to reset a form when the selected item changes.
```jsx
// Switching between users keeps the old draft text ❌
<EditProfile user={user} />

// A new key per user gives a fresh component (and fresh state) ✅
<EditProfile key={user.id} user={user} />
```
---
### 🎯 Interview Questions
- Difference between props and state? ⭐ → Props are read-only inputs from the parent; state is data owned by the component that it can update, which causes a re-render.
- Can a child change its props? → No. Props are read-only; the child calls a callback prop so the parent updates its own state.
- Why should state be immutable? → React compares references to detect changes; mutating keeps the same reference, so React may skip the re-render and other code sees surprising changes.
- Why does calling setCount(count + 1) twice only add 1? → Both calls read the same count from this render and are batched; use setCount((c) => c + 1) to build on the latest value.
- What is lifting state up? → Moving shared state to the closest common parent and passing it down as props to the siblings that need it.
- What is one-way data flow? → Data moves down from parent to child via props; children communicate up only through callback functions.
- How do you reset a component's state? → Give it a different key; React unmounts the old instance and mounts a new one with fresh state.
### ✍️ Practice Task
- Build a cart: add, remove and change quantity using immutable updates.
- Lift state up so a ProductList and CartSummary share the same cart.
- Reset an edit form when a different user is selected using key.
