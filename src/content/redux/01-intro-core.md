## Redux Introduction & Core Concepts
As an app grows, many components need the same data (user, cart, settings). Passing it through props gets messy. Redux keeps this shared state in one central place with clear rules for changing it.
---
### 🔹 State Management
> State management is how an application stores, reads and updates data that the UI depends on, especially data shared by many components.
---
### 🔹 Redux ⭐
> Redux is an open-source JavaScript library for managing global application state in a predictable way. All global state lives in a single store, it can only be changed by dispatching actions, and pure reducer functions decide how the state changes.
---
### 🔹 Why Redux?
- One central store → single source of truth
- Predictable updates → same action + same state = same result
- Easy debugging with Redux DevTools (time travel)
- Avoids prop drilling for app-wide data
- Clear structure for large apps and teams
---
### 🔹 Three Principles of Redux ⭐
1. Single source of truth → the whole app's global state is stored in one object tree inside one store
1. State is read-only → the only way to change state is to dispatch an action
1. Changes are made with pure functions → reducers take the previous state and an action and return the next state
---
### 🔹 Core Building Blocks
- Store → the object that holds the whole app state
- Action → a plain object { type, payload } that describes what happened
- Reducer → a pure function (state, action) => newState
- Dispatch → the function that sends an action to the store
- Selector → a function that reads part of the state
---
### 🔹 Redux Data Flow (One-Way) ⭐
```text
  UI (button click)
        │  dispatch(addToCart(product))
        ▼
     Action  { type: "cart/addToCart", payload: product }
        │
        ▼
     Reducer (state, action) → new state
        │
        ▼
      Store (saves new state)
        │
        ▼
  UI re-renders (useSelector sees new data)
```
---
### 🔹 Real-Life Example
> Think of Redux like a bank: the store is the bank vault (state), an action is a deposit slip describing what you want, the reducer is the cashier who follows strict rules to update the balance, and you can never change the vault directly.
---
### 🔹 When to Use Redux
- ✅ Many components need the same data that changes often (cart, user session, filters, notifications)
- ✅ Large app or team that needs structure and debugging tools
- ❌ Small apps or data used by one component → useState / Context is enough
- ❌ Only API data → consider RTK Query / React Query
---
### 🔹 Redux vs Redux Toolkit
> Redux is the core library and pattern. Redux Toolkit is the official set of tools that makes writing Redux simple, with much less boilerplate. All new Redux code should use Redux Toolkit.
---
### 🎯 Interview Questions
- What is Redux? Why do we need it? → A library for predictable global state in one store. It avoids prop drilling for shared data, gives predictable updates and great debugging.
- What are the three principles of Redux? → Single source of truth, state is read-only (change it only by dispatching actions), and changes are made with pure reducers.
- Explain store, action, reducer and dispatch. → The store holds state; an action describes what happened; a reducer computes the new state from state + action; dispatch sends the action to the store.
- Explain the Redux data flow. → UI dispatches an action → the reducer returns new state → the store saves it → subscribed components (useSelector) re-render. Data flows one way.
- When should you NOT use Redux? → For small apps, state used by one component, or only server data (use useState, Context, or RTK Query / React Query).
- Difference between Redux and Redux Toolkit? → Redux is the core pattern; Redux Toolkit is the official toolset (configureStore, createSlice, Immer, thunks, RTK Query) that removes boilerplate.
### ✍️ Practice Task
- Draw the Redux data flow for "Add to cart" in PPS Store.
- List which data in PPS Store should go in Redux and which should stay local.
