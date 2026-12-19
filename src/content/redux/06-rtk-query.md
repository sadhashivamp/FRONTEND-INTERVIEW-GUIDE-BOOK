## RTK Query ⭐
RTK Query is the data fetching and caching tool built into Redux Toolkit. It removes most of the manual work of loading API data: no thunks, no loading flags, no manual caching.
---
### 🔹 RTK Query
> RTK Query is a powerful data fetching and caching library included in Redux Toolkit. We define API endpoints once with createApi, and it auto-generates React hooks that handle loading, error, caching, deduplication, refetching and cache invalidation.
---
### 🔹 Create an API Slice
```js
// services/productsApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://fakestoreapi.com" }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => "/products",
      providesTags: ["Product"],
    }),
    getProductById: builder.query({
      query: (id) => "/products/" + id,
    }),
    addProduct: builder.mutation({
      query: (body) => ({ url: "/products", method: "POST", body }),
      invalidatesTags: ["Product"], // refetch getProducts
    }),
  }),
});

export const { useGetProductsQuery, useGetProductByIdQuery, useAddProductMutation } = productsApi;
```
---
### 🔹 Add to the Store
```js
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefault) => getDefault().concat(productsApi.middleware),
});
```
---
### 🔹 Queries (Read Data)
```jsx
function ProductList() {
  const { data: products, isLoading, isError, error, refetch } = useGetProductsQuery();
  if (isLoading) return <Spinner />;
  if (isError) return <p>Error: {error.status}</p>;
  return products.map((p) => <ProductCard key={p.id} product={p} />);
}
```
- isLoading → first load; isFetching → any load (including background refetch)
- Options: skip, pollingInterval, refetchOnFocus, refetchOnMountOrArgChange
---
### 🔹 Mutations (Create / Update / Delete)
```js
const [addProduct, { isLoading }] = useAddProductMutation();
const handleSave = async () => {
  try {
    await addProduct({ title: "Shoes", price: 999 }).unwrap();
  } catch (err) {
    console.error(err);
  }
};
```
---
### 🔹 Caching & Tags ⭐
> RTK Query caches each query result by its endpoint and arguments. Many components using the same query share one request. providesTags marks cached data, and invalidatesTags on a mutation tells RTK Query which cached data is outdated, so it refetches automatically.
---
### 🔹 Auth Header
```js
baseQuery: fetchBaseQuery({
  baseUrl: "/api",
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) headers.set("Authorization", "Bearer " + token);
    return headers;
  },
}),
```
---
### ⚖️ RTK Query vs createAsyncThunk
| | createAsyncThunk | RTK Query |
| Loading/error state | Write manually | Automatic |
| Caching | Manual | Built-in |
| Refetch / invalidation | Manual | Tags |
| Code amount | More | Much less |
| Best for | Custom async logic | API data (CRUD) |
---
### 🔹 RTK Query vs React Query
> Both solve server state. RTK Query is part of Redux Toolkit and works with the Redux store and DevTools. React Query (TanStack Query) is independent of Redux and very popular in non-Redux apps.
---
### 🎯 Interview Questions
- What is RTK Query? What problems does it solve? → RTK's data fetching and caching layer. It removes hand-written thunks, loading/error flags, caching, deduplication and refetch logic.
- Difference between a query and a mutation? → A query reads and caches data (GET); a mutation changes data on the server (POST, PUT, DELETE) and can invalidate cached queries.
- How does caching work? What are providesTags and invalidatesTags? → Results are cached per endpoint + arguments and shared between components. Queries providesTags; mutations invalidatesTags, which makes matching queries refetch.
- Difference between isLoading and isFetching? → isLoading is true only for the first load with no data; isFetching is true for any request, including background refetches.
- RTK Query vs createAsyncThunk? → RTK Query handles API CRUD with automatic state and caching; createAsyncThunk is for custom async flows you manage yourself.
- What does unwrap() do? → Turns the mutation result into a promise that resolves with data or throws the error.
### ✍️ Practice Task
- Replace the products thunk in PPS Store with RTK Query.
- Add a mutation that invalidates the product list.
