## Events, Conditional Rendering & Lists
These three are used in almost every React component: reacting to user actions, showing different UI based on conditions, and rendering lists of data.
---
### 🔹 Event Handling
> React handles events with camelCase props (onClick, onChange, onSubmit) and we pass a function, not a string. React wraps native events in a SyntheticEvent that works the same in all browsers.
```jsx
<button onClick={handleClick}>Save</button> {/* ✅ pass function */}
<button onClick={handleClick()}>Save</button> {/* ❌ calls it during render */}
<button onClick={() => removeItem(item.id)}>X</button> {/* pass arguments */}
```
---
### 🔹 SyntheticEvent
> A SyntheticEvent is React's cross-browser wrapper around the native browser event, with the same interface (e.target, preventDefault, stopPropagation). e.nativeEvent gives the original event. Since React 17, events are attached to the root container, not document.
```jsx
const handleSubmit = (e) => {
  e.preventDefault();
  e.stopPropagation();
};
```
---
### 🔹 Conditional Rendering ⭐
> Conditional rendering means showing different JSX depending on a condition, using if/else, the ternary operator, && or an early return.
```jsx
// if / early return
if (loading) return <Spinner />;
if (error) return <ErrorMessage />;

// ternary
{isLoggedIn ? <Profile /> : <LoginButton />}

// && (show or nothing)
{cart.length > 0 && <CartBadge count={cart.length} />}

// return null to render nothing
```
---
### 🔹 The && Trap with 0 ⭐
> If the left side of && is 0, React renders "0" on the screen. Convert to a boolean.
```jsx
{items.length && <List />} // ❌ shows 0 when empty
{items.length > 0 && <List />} // ✅
{!!items.length && <List />} // ✅
```
---
### 🔹 Rendering Lists
> We render lists by mapping an array to JSX elements. Each element needs a unique key prop.
```jsx
<ul>
  {products.map((p) => (
    <li key={p.id}>{p.title} – ₹{p.price}</li>
  ))}
</ul>

// filter + map
{products.filter((p) => p.inStock).map((p) => <ProductCard key={p.id} product={p} />)}
```
---
### 🔹 Keys ⭐
> A key is a special prop that gives each list item a stable identity. React uses keys during reconciliation to know which items were added, removed or moved, so it can reuse DOM nodes and keep component state with the right item.
- Use a unique, stable ID from the data (p.id)
- Avoid array index as key when items can be added, removed or reordered (causes wrong state, e.g. input values jump to other rows)
- Never use Math.random() as a key (new key every render = remounts)
- Keys must be unique among siblings only
---
### 🔹 Empty State
```jsx
{products.length === 0 ? <p>No products found</p> : products.map((p) => <ProductCard key={p.id} product={p} />)}
```
---
### 🎯 Interview Questions
- How is event handling in React different from HTML? → Event names are camelCase, you pass a function instead of a string, you call e.preventDefault() instead of returning false, and React gives you a SyntheticEvent.
- What is a SyntheticEvent? → React's cross-browser wrapper around the native event with the same API; e.nativeEvent gives the original.
- Why does onClick={handleClick()} cause a problem? → It calls the function during render instead of passing it, so it runs on every render (and can cause infinite loops if it sets state).
- Ways to do conditional rendering in React? → if/early return, ternary, && and returning null.
- Why does {count && <X/>} sometimes print 0? → && returns its left value when it is falsy, and React renders the number 0; use count > 0 &&.
- Why are keys important? Why not use the index? ⭐ → Keys let React match items between renders. With an index, reordering or deleting items gives items the wrong state (like input values moving to another row).
### ✍️ Practice Task
- Render a product list with filters (in stock, price range) and an empty state.
- Reproduce the index-as-key bug with inputs in a list, then fix it with ids.
