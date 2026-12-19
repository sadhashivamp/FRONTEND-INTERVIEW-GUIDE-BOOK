## createSlice, Reducers & Actions ⭐
createSlice is the heart of Redux Toolkit. One function call creates the reducer and all the action creators for one feature of the app.
---
### 🔹 Action
> An action is a plain JavaScript object that describes what happened in the app. It must have a type field and usually a payload with extra data.
```js
{ type: "cart/addToCart", payload: { id: 1, title: "Shoes", price: 999 } }
```
---
### 🔹 Action Creator
> An action creator is a function that creates and returns an action object. createSlice generates them automatically.
---
### 🔹 Reducer ⭐
> A reducer is a pure function that takes the current state and an action, and returns the next state. It must not mutate the original state, call APIs, or do random/side-effect work.
```js
// Plain Redux reducer (old way)
function counterReducer(state = { value: 0 }, action) {
  switch (action.type) {
    case "counter/increment":
      return { ...state, value: state.value + 1 };
    default:
      return state;
  }
}
```
---
### 🔹 Slice ⭐
> A slice is the Redux logic for one feature of the app (cart, auth, products): its name, initial state, reducers and generated actions. createSlice builds all of this from one object.
```js
// features/cart/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) existing.qty += 1;
      else state.items.push({ ...action.payload, qty: 1 });
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    updateQty: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) item.qty = action.payload.qty;
    },
    clearCart: () => initialState,
  },
});

export const { addToCart, removeFromCart, updateQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
```
---
### 🔹 Immer: "Mutating" Safely ⭐
> createSlice uses the Immer library. Inside slice reducers we can write code that looks like mutation (push, item.qty += 1), and Immer turns it into a correct immutable update. Rule: either mutate the draft or return a new value, never both.
---
### 🔹 Generated Action Types
> Action types are created as sliceName/reducerName, for example "cart/addToCart". Calling addToCart(product) returns { type: "cart/addToCart", payload: product }.
---
### 🔹 prepare Callback
> prepare customizes the payload before it reaches the reducer, for example adding an id or timestamp.
```js
addTodo: {
  reducer: (state, action) => { state.push(action.payload); },
  prepare: (text) => ({ payload: { id: nanoid(), text, done: false } }),
},
```
---
### 🔹 reducers vs extraReducers
> reducers define this slice's own actions. extraReducers respond to actions from outside, like createAsyncThunk actions or other slices' actions.
---
### 🎯 Interview Questions
- What is an action? What is an action creator? → An action is a plain object with a type (and usually a payload) describing what happened; an action creator is a function that returns one.
- What is a reducer? Why must it be pure? → A function (state, action) => newState. It must be pure so updates are predictable, testable and work with time-travel debugging.
- What is createSlice and what does it generate? → An RTK function that takes a name, initial state and reducers and generates the slice reducer plus matching action creators and action types.
- How can we write state.items.push() in RTK without breaking immutability? → createSlice uses Immer: we edit a draft and Immer produces a new immutable state from the changes.
- Difference between reducers and extraReducers? → reducers create the slice's own actions; extraReducers handle external actions such as thunk lifecycle actions or other slices' actions.
- What is the format of generated action types? → "sliceName/reducerName", e.g. "cart/addToCart".
### ✍️ Practice Task
- Write cartSlice with add, remove, update quantity and clear.
- Write an authSlice with login and logout.
