## Async Logic with createAsyncThunk
Reducers must be pure and synchronous, so API calls cannot go inside them. Redux uses thunks (and RTK's createAsyncThunk) to run async code and then dispatch the results.
---
### 🔹 Thunk
> A thunk is a function returned by an action creator that receives dispatch and getState. Redux Thunk middleware (included by default in configureStore) lets us dispatch such functions to run async logic like API calls.
```js
const fetchUser = (id) => async (dispatch, getState) => {
  dispatch(userLoading());
  const res = await fetch("/api/users/" + id);
  dispatch(userLoaded(await res.json()));
};
dispatch(fetchUser(1));
```
---
### 🔹 createAsyncThunk ⭐
> createAsyncThunk is a Redux Toolkit function that creates a thunk for an async request. It automatically dispatches three action types: pending (request started), fulfilled (success with data) and rejected (error).
```js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      if (!res.ok) throw new Error("Failed to load");
      return await res.json(); // becomes action.payload in fulfilled
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);
```
---
### 🔹 Handle It in extraReducers ⭐
> extraReducers lets a slice respond to actions defined outside it, like the pending/fulfilled/rejected actions from createAsyncThunk.
```js
const productsSlice = createSlice({
  name: "products",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});
```
---
### 🔹 Use in a Component
```jsx
function ProductList() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((s) => s.products);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  if (status === "loading") return <Spinner />;
  if (status === "failed") return <p>{error}</p>;
  return items.map((p) => <ProductCard key={p.id} product={p} />);
}
```
---
### 🔹 Passing Arguments & unwrap()
> The first argument of the payload creator is what we pass when dispatching. dispatch(thunk()).unwrap() returns a promise that resolves with the payload or throws the error, useful for showing toasts after success/failure.
```js
export const addToCartApi = createAsyncThunk("cart/add", async (productId) => {
  const res = await fetch("/api/cart", { method: "POST", body: JSON.stringify({ productId }) });
  return res.json();
});

try {
  await dispatch(addToCartApi(5)).unwrap();
  toast.success("Added!");
} catch (e) {
  toast.error("Failed");
}
```
---
### 🔹 thunkAPI Object
- dispatch, getState → access store inside the thunk
- rejectWithValue → send a custom error payload
- signal → AbortSignal to cancel fetch
- condition option → skip the request (e.g. already loading)
---
### 🎯 Interview Questions
- Why can't we call APIs inside reducers? → Reducers must be pure and synchronous; API calls are side effects with async results, which breaks predictability.
- What is a thunk? → A function dispatched instead of an action; the thunk middleware calls it with dispatch and getState so it can run async logic and dispatch results.
- What is createAsyncThunk? Which actions does it dispatch? → An RTK helper that wraps an async function and dispatches pending, fulfilled and rejected actions.
- What is extraReducers used for? → Handling actions created outside the slice, such as a thunk's pending/fulfilled/rejected actions.
- What does rejectWithValue do? → Returns a custom error payload so the rejected action carries it in action.payload.
- What does unwrap() return? → A promise that resolves with the fulfilled payload or throws the rejected error, so you can use try/catch in the component.
### ✍️ Practice Task
- Load products in PPS Store with createAsyncThunk and show loading/error states.
- Show a success toast using unwrap().
