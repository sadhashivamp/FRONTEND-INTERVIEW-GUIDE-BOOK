---
id: infinite-scroll-products
title: Infinite scroll in a real feature: a product feed
tech: react
topic: machine-coding-classic-problems
minutes: 7
summary: Load 10 products, then the next 10 whenever the user nears the bottom, and stop cleanly when the data runs out.
---
## Where you see it
Instagram, LinkedIn, Flipkart and YouTube never show a "page 2" button: more items appear as you scroll. Behind it is a simple loop of "watch the bottom, fetch the next page, append".
- Social feeds and product listings
- Search results and comment threads
- Chat history (scrolling up instead of down)

## Understand the flow
```flow
Page loads | API fetches first 10 products :: useEffect runs once with page = 1 and calls the API.
Display 10 products :: The results are added to state and React renders the list.
!warn User scrolls near the bottom :: An invisible "sentinel" div sits after the last item. IntersectionObserver tells us when it enters the screen (a bit before, using rootMargin).
Load next 10 products :: page becomes 2, the effect fetches page 2, and the new items are appended, not replacing the old ones.
?More data available? :: The API returns hasMore, or fewer than 10 items means it's the end.
YES: Continue loading | the observer keeps watching || NO: Stop API calls | show "You've seen everything" :: Also stop while a request is already loading, so one scroll can't fire two requests.
```

## Build it step by step
### Step 1: State for items, page, loading and hasMore
```jsx
const [items, setItems] = useState([]);
const [page, setPage] = useState(1);
const [loading, setLoading] = useState(false);
const [hasMore, setHasMore] = useState(true);
```
### Step 2: Fetch a page whenever page changes
```jsx
useEffect(() => {
  let ignore = false;
  setLoading(true);
  fetchProducts(page).then((data) => {
    if (ignore) return;
    setItems((prev) => [...prev, ...data.items]); // append
    setHasMore(data.hasMore);
    setLoading(false);
  });
  return () => { ignore = true; };
}, [page]);
```
### Step 3: Watch a sentinel at the bottom
```jsx
const sentinel = useRef(null);
useEffect(() => {
  if (!hasMore || loading) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) setPage((p) => p + 1);
  }, { rootMargin: "200px" });
  observer.observe(sentinel.current);
  return () => observer.disconnect();
}, [hasMore, loading]);
```

## Try it
```jsx
// mock API: 45 products, 10 per page
function fetchProducts(page) {
  return new Promise((resolve) =>
    setTimeout(() => {
      const start = (page - 1) * 10;
      const items = Array.from({ length: Math.max(0, Math.min(10, 45 - start)) }, (_, i) => ({
        id: start + i + 1,
        name: `Product ${start + i + 1}`,
      }));
      resolve({ items, hasMore: start + 10 < 45 });
    }, 500)
  );
}

export default function ProductFeed() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinel = useRef(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    console.log("fetching page", page);
    fetchProducts(page).then((data) => {
      if (ignore) return;
      setItems((prev) => [...prev, ...data.items]);
      setHasMore(data.hasMore);
      setLoading(false);
    });
    return () => {
      ignore = true;
    };
  }, [page]);

  useEffect(() => {
    if (!hasMore || loading) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setPage((p) => p + 1);
      },
      { rootMargin: "100px" }
    );
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  return (
    <div>
      <h3>Products ({items.length})</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((p) => (
          <li key={p.id} style={{ padding: 16, margin: "8px 0", border: "1px solid #ddd", borderRadius: 8 }}>
            {p.name}
          </li>
        ))}
      </ul>
      {loading && <p>Loading…</p>}
      {!hasMore && <p>🎉 You've seen everything.</p>}
      <div ref={sentinel} style={{ height: 1 }} />
    </div>
  );
}
```

## Common mistakes
- Replacing items instead of appending, so earlier products disappear.
- Firing two requests for one scroll because you didn't block loading while a fetch is in progress.
- Listening to the scroll event and checking positions on every pixel. IntersectionObserver is cheaper and simpler.
- No end state: the app keeps calling the API for empty pages.
- Very long feeds get slow: combine with list virtualization when there are thousands of items.

## Explain it in an interview
> I keep items, page, loading and hasMore in state. An effect fetches whenever page changes and appends the results. A sentinel div after the list is watched by IntersectionObserver; when it comes into view and we're not loading and there's more data, I increase the page. When the API says there's nothing left I stop observing, and I ignore stale responses in the effect cleanup.
