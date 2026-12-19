## Data Fetching & Server State
Almost every React app talks to an API. Handling loading, errors, caching and refetching by hand gets messy fast, which is why libraries like TanStack Query (React Query) and RTK Query are now the standard, and a common interview topic.
---
### 🔹 Client State vs Server State ⭐
> Client state belongs to the browser (open modal, selected tab, form input). Server state lives on the server and is only a copy in the browser (products, user profile): it can go stale, be changed by others, and needs caching and refetching. Different tools suit each.
| Client state | Server state |
| Owned by the UI | Owned by the server |
| useState, useReducer, Context, Zustand | React Query, RTK Query, SWR |
| Always up to date | Can become stale |
---
### 🔹 Fetching with useEffect (the manual way)
> Fetching in useEffect works, but you must handle loading, errors, race conditions and cleanup yourself, and there is no caching or deduplication between components.
```jsx
function Products() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/products", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });
    return () => controller.abort();
  }, []);

  if (status === "loading") return <Spinner />;
  if (status === "error") return <p>Could not load products.</p>;
  return products.map((p) => <ProductCard key={p.id} product={p} />);
}
```
---
### 🔹 TanStack Query (React Query) ⭐
> React Query manages server state: it fetches, caches by a query key, deduplicates identical requests, refetches stale data in the background, retries failures and gives ready-made loading and error states.
```jsx
const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>

function Products() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: () => fetch("/api/products").then((r) => r.json()),
    staleTime: 60_000, // treat data as fresh for 1 minute
  });

  if (isPending) return <Spinner />;
  if (isError) return <p>{error.message}</p>;
  return data.map((p) => <ProductCard key={p.id} product={p} />);
}
```
---
### 🔹 Query Keys
> The query key identifies cached data. Include every variable the request depends on, so a new id or filter gets its own cache entry and refetches automatically.
```jsx
useQuery({
  queryKey: ["product", id],
  queryFn: () => getProduct(id),
  enabled: !!id, // wait until id exists
});
```
---
### 🔹 useMutation & Cache Invalidation ⭐
> useMutation runs create/update/delete requests. After success, invalidate the related queries so React Query refetches fresh data.
```jsx
const queryClient = useQueryClient();

const addToCart = useMutation({
  mutationFn: (productId) =>
    fetch("/api/cart", { method: "POST", body: JSON.stringify({ productId }) }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["cart"] });
  },
});

<button disabled={addToCart.isPending} onClick={() => addToCart.mutate(product.id)}>
  Add to cart
</button>
```
---
### 🔹 Optimistic Updates
> An optimistic update changes the UI immediately, before the server answers, and rolls back if the request fails. It makes likes, toggles and cart updates feel instant.
---
### 🔹 staleTime vs gcTime
> staleTime is how long data counts as fresh (no refetch). gcTime (formerly cacheTime) is how long unused data stays in memory before it is removed.
---
### 🔹 Pagination & Infinite Scroll
```jsx
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
  queryKey: ["products"],
  queryFn: ({ pageParam }) => getProducts(pageParam),
  initialPageParam: 1,
  getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
});
```
---
### 🔹 Axios & Interceptors
> Axios is a popular HTTP client. It parses JSON automatically, rejects on HTTP errors (unlike fetch), and supports interceptors to attach auth tokens or handle 401 responses in one place.
```jsx
const api = axios.create({ baseURL: "/api" });

api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${getToken()}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) logout();
    return Promise.reject(error);
  },
);
```
---
### ⚖️ useEffect fetch vs React Query vs RTK Query
| | useEffect + fetch | React Query | RTK Query |
| Caching & dedup | ❌ Manual | ✅ | ✅ |
| Background refetch | ❌ | ✅ | ✅ |
| Loading / error states | Manual | Built in | Built in |
| Best when | Tiny apps, one-off calls | Any app, no Redux needed | Apps already using Redux Toolkit |
---
### 🎯 Interview Questions
- What is the difference between client state and server state? → Client state is owned by the UI; server state is a cached copy of data owned by the server that can go stale and needs refetching.
- Why use React Query instead of fetching in useEffect? → It gives caching, deduplication, background refetching, retries, pagination and loading/error states out of the box, and avoids race-condition bugs.
- What is a query key? → An array that identifies cached data; include every variable the request depends on.
- How do you refresh data after a mutation? → Invalidate the related query keys in onSuccess (or update the cache directly).
- What is an optimistic update? → Updating the UI before the server confirms, then rolling back if the request fails.
- Difference between staleTime and gcTime? → staleTime controls how long data is considered fresh; gcTime controls how long unused data stays cached.
- How do you attach an auth token to every request? → An axios request interceptor (or a shared fetch wrapper) that adds the Authorization header.
### ✍️ Practice Task
- Replace a useEffect fetch with useQuery and compare the code.
- Add an "Add to cart" mutation that invalidates the cart query.
- Build an infinite product list with useInfiniteQuery.
