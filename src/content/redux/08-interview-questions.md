## Top Redux Interview Questions
The most asked Redux and Redux Toolkit questions, with short and clear answers. Say the answer out loud first, then tap Show answer.
---
### 🎯 Interview Questions
- What is Redux? ⭐ → A predictable state management library that keeps the global state of an app in a single store. State is changed only by dispatching actions, which are handled by pure reducer functions.
- What are the three principles of Redux? ⭐ → 1) Single source of truth (one store). 2) State is read-only (change it only by dispatching actions). 3) Changes are made with pure functions (reducers).
- Explain the Redux data flow. ⭐ → UI dispatches an action → the store calls the reducer with current state and action → reducer returns new state → store saves it → subscribed components (useSelector) re-render.
- What is Redux Toolkit and why use it? → The official, recommended way to write Redux. It removes boilerplate with configureStore, createSlice and createAsyncThunk, includes Immer for easy immutable updates, and sets up Redux DevTools and thunk by default.
- What is a reducer? Why must it be pure? → A function (state, action) => newState. It must be pure (no API calls, no random values, no mutation of the original state) so updates are predictable, testable and time-travel debugging works.
- How can we "mutate" state in createSlice? → createSlice uses Immer. We write code that looks like mutation (state.items.push(x)), and Immer creates a new immutable state behind the scenes.
- What is middleware? → It sits between dispatching an action and the reducer. It is used for async logic, logging, analytics or error reporting. Examples: redux-thunk, redux-saga, RTK Query middleware.
- What is createAsyncThunk? → A function that creates a thunk for async logic (like API calls) and automatically dispatches pending, fulfilled and rejected actions, handled in extraReducers.
- What is RTK Query? → A data fetching and caching tool built into Redux Toolkit. It auto-generates hooks (useGetProductsQuery), handles loading/error states, caching, refetching and cache invalidation with tags.
- useSelector vs useDispatch? → useSelector reads data from the store and re-renders the component when the selected value changes. useDispatch returns the dispatch function to send actions.
- Redux vs Context API? ⭐ → Context is good for low-frequency global values (theme, user). Redux is better for large, frequently updated state: it has selectors (fewer re-renders), middleware, DevTools and a clear structure.
- What is a selector? What is createSelector? → A selector is a function that reads a piece of state. createSelector (Reselect) creates memoized selectors that recompute only when their inputs change, avoiding expensive recalculation and re-renders.
- Redux Thunk vs Redux Saga? → Thunk lets action creators return functions (simple async logic). Saga uses generator functions for complex flows (cancellation, debouncing, parallel tasks). Most new apps use thunks or RTK Query.
- What should NOT go in Redux? → Form input state, UI-only local state (modal open), and non-serializable values (functions, class instances, Promises). Server data is often better in RTK Query / React Query.
- How do you persist Redux state? → Use redux-persist to save parts of the store to localStorage and rehydrate on reload, or save manually in a store subscription.
- Redux vs Zustand? → Zustand is a smaller, simpler store with hooks and less structure. Redux Toolkit is more structured with DevTools, middleware and RTK Query, which suits big teams and complex apps.
### ✍️ Practice Task
- Answer all 16 questions out loud without looking.
- Draw the Redux data flow diagram from memory.
