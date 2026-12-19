## Redux Best Practices & Alternatives
This page covers selectors, middleware, folder structure, state shape and how Redux compares to other state tools.
---
### 🔹 Selectors ⭐
> A selector is a function that takes the Redux state and returns a specific piece of it. Keeping selectors in the slice file keeps components simple and makes refactoring easy.
```js
export const selectCartItems = (state) => state.cart.items;
const items = useSelector(selectCartItems);
```
---
### 🔹 Memoized Selectors (createSelector) ⭐
> createSelector creates a selector that caches its result and recalculates only when its input selectors return new values. This avoids heavy recalculation and stops useSelector from returning a new array every time (which would cause re-renders).
```js
import { createSelector } from "@reduxjs/toolkit";

export const selectCartTotal = createSelector(
  [selectCartItems],
  (items) => items.reduce((sum, i) => sum + i.price * i.qty, 0)
);
```
---
### 🔹 Middleware
> Middleware is a function that runs between dispatching an action and the reducer. It can log, change, delay or stop actions, and run async code.
```js
const logger = (store) => (next) => (action) => {
  console.log("dispatching", action.type);
  const result = next(action);
  console.log("next state", store.getState());
  return result;
};

configureStore({
  reducer: rootReducer,
  middleware: (getDefault) => getDefault().concat(logger),
});
```
---
### 🔹 Normalized State
> Normalizing means storing items by ID in an object instead of nested arrays, so updates and lookups are fast and data is not duplicated. RTK's createEntityAdapter helps with this.
```js
// { ids: [1, 2], entities: { 1: {...}, 2: {...} } }
const productsAdapter = createEntityAdapter();
```
---
### 🔹 Folder Structure (Feature-Based)
```text
src/
  app/store.js
  features/
    cart/cartSlice.js
    cart/Cart.jsx
    auth/authSlice.js
  services/api.js   (RTK Query)
```
---
### 🔹 Best Practices
- Use Redux Toolkit (not old hand-written Redux)
- One slice per feature
- Keep state minimal and serializable (no functions, Promises, class instances)
- Derive values with selectors instead of storing them
- Keep local UI state (modal open, input text) in components
- Use RTK Query for server data
- Typed hooks in TypeScript: useAppSelector, useAppDispatch
---
### ⚖️ Redux vs Context vs Zustand vs React Query ⭐
| | Redux Toolkit | Context API | Zustand | React Query / RTK Query |
| Type | Global client state | Value sharing | Global client state | Server state (API) |
| Boilerplate | Medium | Low | Very low | Low |
| Re-render control | Selectors | All consumers re-render | Selectors | Per query |
| DevTools | ✅ Excellent | ❌ | ✅ | ✅ |
| Best for | Large apps, teams | Theme, auth, locale | Small/medium apps | Fetching & caching |
---
### 🔹 Client State vs Server State
> Client state is owned by the frontend (cart, theme, filters). Server state comes from an API and can be stale (products, orders). Server state needs caching and refetching, so tools like RTK Query or React Query handle it better than plain Redux.
---
### 🎯 Interview Questions
- What is a selector? Why use createSelector? → A function that reads part of the state. createSelector memoizes it, recomputing only when inputs change, which saves work and keeps references stable to avoid re-renders.
- What is middleware? Write a simple logger middleware. → Code between dispatch and the reducer: store => next => action => { console.log(action.type); return next(action); }.
- What is normalized state? → Storing records by id ({ ids, entities }) instead of nested arrays, for fast lookups and no duplication.
- What should not be stored in Redux? → Non-serializable values (functions, Promises, class instances), local UI/form state, and derived values that selectors can compute.
- Redux vs Context vs Zustand: when to use each? → Context for low-frequency values like theme or auth; Zustand for simple global state in small/medium apps; Redux Toolkit for large apps needing structure, DevTools and middleware.
- Client state vs server state? → Client state belongs to the UI (cart, theme); server state is a cached copy of backend data that needs fetching, caching and refetching.
### ✍️ Practice Task
- Add selectCartTotal with createSelector in PPS Store.
- Write a logger middleware and add it to your store.
