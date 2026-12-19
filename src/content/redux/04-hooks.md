## useSelector & useDispatch
These two hooks from react-redux connect React components to the Redux store: one reads data, the other sends actions.
---
### 🔹 useSelector ⭐
> useSelector is a React-Redux hook that reads a value from the Redux store using a selector function. The component subscribes to the store and re-renders only when the value returned by the selector changes (compared with ===).
```js
import { useSelector } from "react-redux";

const items = useSelector((state) => state.cart.items);
const count = useSelector((state) => state.cart.items.length);
```
---
### 🔹 useDispatch ⭐
> useDispatch returns the store's dispatch function, which we call with an action to update the state.
```jsx
import { useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "./cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  return <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>;
}
```
---
### 🔹 Full Example
```jsx
function CartPage() {
  const items = useSelector((s) => s.cart.items);
  const total = useSelector(selectCartTotal); // memoized selector
  const dispatch = useDispatch();

  return (
    <div>
      {items.map((i) => (
        <div key={i.id}>
          {i.title} x {i.qty}
          <button onClick={() => dispatch(removeFromCart(i.id))}>Remove</button>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}
```
---
### 🔹 Avoid Unnecessary Re-renders ⭐
> If a selector returns a new object or array every time (like filter or map), the component re-renders on every store update, because the reference is always new.
```js
// ❌ New array each time → re-renders on any state change
const inStock = useSelector((s) => s.products.items.filter((p) => p.inStock));

// ✅ Memoized selector
const selectInStock = createSelector([(s) => s.products.items], (items) => items.filter((p) => p.inStock));
const inStock = useSelector(selectInStock);

// ✅ Select multiple primitives separately, or use shallowEqual
import { shallowEqual } from "react-redux";
const { name, email } = useSelector((s) => ({ name: s.user.name, email: s.user.email }), shallowEqual);
```
---
### 🔹 Typed Hooks (TypeScript)
```ts
// app/hooks.ts
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```
---
### 🔹 Old Way: connect()
> Before hooks, components were connected with the connect HOC using mapStateToProps and mapDispatchToProps. Hooks are now the recommended way.
```js
export default connect((state) => ({ items: state.cart.items }), { addToCart })(Cart);
```
---
### 🎯 Interview Questions
- What do useSelector and useDispatch do? → useSelector reads a value from the store and subscribes the component to it; useDispatch returns dispatch so the component can send actions.
- When does a component using useSelector re-render? → After an action, when the selector's return value is different by === from the previous one.
- Why can returning a new array from useSelector cause performance issues? → filter/map create a new reference on every run, so === always fails and the component re-renders on every store update.
- What is shallowEqual used for? → As useSelector's second argument, it compares the returned object's top-level fields instead of the reference.
- What is the difference between hooks and connect()? → connect is a HOC that maps state and dispatch to props; hooks do it inside the component with less code. Hooks are the recommended style.
- How do you type useSelector and useDispatch in TypeScript? → Infer RootState and AppDispatch from the store and create useAppSelector / useAppDispatch with .withTypes().
### ✍️ Practice Task
- Show the cart count in the navbar with useSelector.
- Create useAppSelector / useAppDispatch typed hooks.
