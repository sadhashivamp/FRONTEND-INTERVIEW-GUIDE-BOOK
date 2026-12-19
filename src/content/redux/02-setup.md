## Redux Toolkit Setup
Setting up Redux Toolkit takes three steps: install the packages, create the store with configureStore, and wrap the app in a Provider.
---
### 🔹 Redux Toolkit (RTK) ⭐
> Redux Toolkit is the official, recommended way to write Redux logic. It provides configureStore, createSlice, createAsyncThunk and RTK Query, uses Immer for simple immutable updates, and includes good defaults (Redux DevTools, thunk middleware, serializability checks).
---
### 🔹 Step 1: Install
```bash
npm install @reduxjs/toolkit react-redux
```
- @reduxjs/toolkit → Redux core + RTK helpers
- react-redux → connects Redux to React (Provider, useSelector, useDispatch)
---
### 🔹 Step 2: Create the Store (configureStore) ⭐
> configureStore creates the Redux store. It combines slice reducers, adds the thunk middleware, turns on Redux DevTools, and adds development checks for accidental mutation and non-serializable values.
```js
// app/store.js
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer, // state.cart
    auth: authReducer, // state.auth
  },
});
```
---
### 🔹 Step 3: Provide the Store to React ⭐
> Provider from react-redux makes the store available to every component in the app, so useSelector and useDispatch work anywhere inside it.
```jsx
// main.jsx
import { Provider } from "react-redux";
import { store } from "./app/store";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```
---
### 🔹 TypeScript Types
```ts
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```
---
### 🔹 Store Methods
- store.getState() → current state
- store.dispatch(action) → send an action
- store.subscribe(listener) → run code on every state change
---
### 🔹 Redux DevTools
> The Redux DevTools browser extension shows every dispatched action, the state before and after, a diff, and lets us time-travel (jump back to old states). configureStore enables it automatically in development.
---
### ⚖️ Old Redux vs Redux Toolkit
| Old Redux | Redux Toolkit |
| createStore + manual setup | configureStore |
| Action type constants + action creators + switch reducers | createSlice |
| Manual immutable spreads | Immer (write "mutating" code) |
| Install thunk + DevTools manually | Included by default |
| Lots of boilerplate | Much less code |
---
### 🔹 With Next.js (App Router)
> In Next.js, create the store per request inside a client component (StoreProvider with "use client") using useRef, so data is not shared between users on the server.
---
### 🎯 Interview Questions
- What is Redux Toolkit and why is it recommended? → The official way to write Redux. It removes boilerplate with createSlice and configureStore, uses Immer for safe updates and ships good defaults.
- What does configureStore do automatically? → Combines slice reducers, adds thunk middleware, enables Redux DevTools, and adds dev checks for mutations and non-serializable values.
- What is the role of Provider? → It puts the store in React context so any component inside can use useSelector and useDispatch.
- Difference between @reduxjs/toolkit and react-redux? → @reduxjs/toolkit is Redux itself plus helpers; react-redux is the binding layer for React (Provider and hooks).
- What are RootState and AppDispatch types? → Types inferred from the store: RootState is the full state shape and AppDispatch is the dispatch type that knows about thunks.
- What can you do with Redux DevTools? → See every action, inspect state before and after with a diff, and time-travel to earlier states.
### ✍️ Practice Task
- Set up a store with cart and auth slices in PPS Store.
- Install Redux DevTools and watch actions while adding items to the cart.
