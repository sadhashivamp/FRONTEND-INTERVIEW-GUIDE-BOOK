---
id: usestate-cart-badge
title: useState in a real feature: the cart badge that didn't update
tech: react
topic: props-state
minutes: 6
summary: Why changing a variable doesn't update the screen, why state updates are batched, and how immutable updates trigger a re-render.
---
## Where you see it
Every "Add to cart" button changes a number in the header badge. If you store the cart in a normal variable or change the array with `push`, the badge never updates. React only re-renders when **state changes to a new value**.
- Cart counts, likes, unread badges
- Toggling a menu open and closed
- Any value that should change what's on screen

## Understand the flow
```flow
User clicks Add to cart | onClick runs :: Your handler calls setCart with a new array.
setCart(newCart) | schedules a re-render :: The screen doesn't change yet. React queues the update (and batches several updates together).
!info React calls the component again | with the new state :: This is the render phase: your function runs from top to bottom with cart = the new array.
Compare with the last render | Object.is(old, new) :: If the state is the exact same value (same array reference), React skips the update.
?Is it a new array? :: [...cart, item] creates a new array; cart.push(item) changes the old one.
YES: Update the DOM | badge shows 1 || NO: Nothing happens | push mutated the same array :: That's why you never mutate state.
```

## Build it step by step
### Step 1: A normal variable does not work
```jsx
let count = 0; // changing this never re-renders
```
### Step 2: State with a new value
```jsx
const [cart, setCart] = useState([]);
const add = (item) => setCart((prev) => [...prev, item]); // new array
```
### Step 3: Derive, don't duplicate
```jsx
const count = cart.length; // no extra useState for the count
const total = cart.reduce((sum, i) => sum + i.price, 0);
```

## Try it
```jsx
export default function Shop() {
  const [cart, setCart] = useState([]);
  let plainVariable = 0;

  const addRight = () => setCart((prev) => [...prev, { id: Date.now(), price: 499 }]);
  const addWrong = () => {
    cart.push({ id: Date.now(), price: 499 }); // mutates: same array reference
    setCart(cart); // React sees the same value and skips the render
    console.log("pushed, but cart.length =", cart.length, "and the badge didn't change");
  };
  const addVariable = () => {
    plainVariable++;
    console.log("variable is", plainVariable, "but the screen ignores it");
  };

  return (
    <div>
      <h3>🛒 Cart: {cart.length} items, ₹{cart.reduce((s, i) => s + i.price, 0)}</h3>
      <button onClick={addRight}>Add (correct)</button>{" "}
      <button onClick={addWrong}>Add with push (wrong)</button>{" "}
      <button onClick={addVariable}>Add to a variable (wrong)</button>
      <p>Click "push" a few times, then "correct": the hidden pushed items suddenly appear.</p>
    </div>
  );
}
```

## Common mistakes
- Mutating state (`push`, `obj.x = 1`) and calling set with the same reference.
- Reading state right after setting it: the value updates on the next render, not immediately.
- Using `setCount(count + 1)` three times and expecting +3. Use the updater form `setCount((c) => c + 1)`.
- Storing values you can calculate (counts, totals, filtered lists) in extra state.

## Explain it in an interview
> State is a value React remembers between renders. Calling the setter schedules a re-render, React runs the component again and updates only what changed in the DOM. React compares the old and new value with Object.is, so I always create new arrays and objects instead of mutating, use the updater function when the next value depends on the previous one, and derive totals instead of storing them.
