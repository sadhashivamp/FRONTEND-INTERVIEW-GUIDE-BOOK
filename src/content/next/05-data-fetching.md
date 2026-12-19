## Data Fetching & Caching (App Router)
In the App Router, Server Components can be async and fetch data directly. Next.js adds caching options on top of fetch so we can choose between static, dynamic and revalidated data.
---
### 🔹 Fetching in Server Components ⭐
> A Server Component can be an async function that awaits data before rendering. The fetch runs on the server, so API keys stay secret and no client-side loading state or useEffect is needed.
```jsx
// app/products/page.js
export default async function ProductsPage() {
  const res = await fetch("https://fakestoreapi.com/products", { next: { revalidate: 60 } });
  const products = await res.json();
  return products.map((p) => <ProductCard key={p.id} product={p} />);
}
```
- We can also query a database or ORM (Prisma) directly here.
---
### 🔹 Caching Options ⭐
```js
fetch(url, { cache: "force-cache" });          // cache and reuse (static)
fetch(url, { cache: "no-store" });             // always fresh (dynamic, like SSR)
fetch(url, { next: { revalidate: 60 } });      // refresh at most every 60s (ISR)
fetch(url, { next: { tags: ["products"] } });  // tag for on-demand revalidation
```
- Note: default caching behavior changed between Next.js versions (15 made fetch uncached by default), so always set it explicitly.
---
### 🔹 Route Segment Config
> Settings exported from a page or layout control the whole route.
```js
export const dynamic = "force-dynamic"; // always render on each request
export const revalidate = 3600;         // revalidate the page every hour
```
---
### 🔹 On-Demand Revalidation
> revalidatePath and revalidateTag clear cached data immediately (for example after a Server Action or a CMS webhook).
```js
import { revalidateTag } from "next/cache";
revalidateTag("products");
```
---
### 🔹 Parallel vs Sequential Fetching
> Awaiting one request after another creates a waterfall. Start independent requests together with Promise.all.
```js
const [user, orders] = await Promise.all([getUser(id), getOrders(id)]);
```
---
### 🔹 Streaming with Suspense
> Wrap slow parts in Suspense so the rest of the page shows immediately and the slow part streams in later.
```jsx
<Suspense fallback={<ReviewsSkeleton />}>
  <Reviews productId={id} />
</Suspense>
```
---
### 🔹 Dynamic Functions
> Using cookies(), headers() or searchParams makes a route dynamic, because the output depends on each request.
---
### 🔹 Client-Side Fetching
> For data that depends on user interaction (search-as-you-type, polling) fetch in Client Components with React Query, SWR or RTK Query.
---
### 🔹 Request Memoization
> If the same fetch (same URL and options) is called in several components during one render, Next.js runs it only once, so we can fetch where data is needed without prop drilling.
---
### 🎯 Interview Questions
- How do you fetch data in the App Router? → Make the Server Component async and await fetch (or a DB call) directly, choosing cache options; use client-side libraries only for interactive data.
- Difference between cache: "no-store" and next: { revalidate }? → no-store fetches fresh on every request (dynamic); revalidate caches the result and refreshes it at most every N seconds (ISR).
- What is on-demand revalidation? → Clearing cached data right away with revalidatePath or revalidateTag, e.g. after a mutation or CMS webhook.
- How do you avoid request waterfalls? → Start independent requests together with Promise.all, and stream slow parts with Suspense.
- What makes a route dynamic? → Using cookies(), headers(), searchParams, cache: "no-store" or dynamic = "force-dynamic".
- When would you still fetch on the client? → For user-driven or real-time data: search-as-you-type, polling, infinite scroll, or data after user interactions.
### ✍️ Practice Task
- Build a products page with revalidate: 60 and a product page with no-store.
- Stream reviews with Suspense and a skeleton.
