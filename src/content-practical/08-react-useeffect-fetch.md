---
id: useeffect-profile-fetch
title: useEffect in a real feature: loading a user profile
tech: react
topic: component-lifecycle-useeffect
minutes: 7
summary: Fetch data when the page opens and when the selected user changes, with loading, errors and cleanup so old responses never win.
---
## Where you see it
A profile page, an order details page, a chat window: they all load data when they open and again when you switch to another item. Getting the effect right avoids flicker, wrong data and infinite loops.
- Detail pages that load by id
- Search results that reload when the query changes
- Subscriptions: websockets, timers, event listeners

## Understand the flow
```flow
Component renders | shows "Loading…" :: The first render happens before any effect runs.
!info After paint, the effect runs | because userId is in the dependency array :: Effects run after the browser has painted, so they never block what the user sees.
Fetch /users/1 | request is in flight :: Meanwhile the user clicks "User 2".
!warn userId changes to 2 | cleanup of the old effect runs first :: React runs the cleanup for userId = 1 (we set ignore = true), then runs the effect again for userId = 2.
Response for user 1 arrives late | ignore is true :: We skip setState, so the old user never overwrites the new one.
?Did the request for user 2 succeed? :: Check response.ok: fetch doesn't reject on 404 or 500.
YES: Show the profile | setUser(data) || NO: Show an error | with a Retry button
```

## Build it step by step
### Step 1: Three pieces of state
```jsx
const [user, setUser] = useState(null);
const [status, setStatus] = useState("loading"); // loading | done | error
```
### Step 2: Fetch in an effect with the right dependency
```jsx
useEffect(() => {
  let ignore = false;
  setStatus("loading");
  getUser(userId)
    .then((data) => { if (!ignore) { setUser(data); setStatus("done"); } })
    .catch(() => { if (!ignore) setStatus("error"); });
  return () => { ignore = true; }; // cleanup: drop stale results
}, [userId]);
```
### Step 3: For real fetch, cancel too
```jsx
const controller = new AbortController();
fetch(`/api/users/${userId}`, { signal: controller.signal });
return () => controller.abort();
```

## Try it
```jsx
// mock API: user 1 is slow, user 2 is fast, user 3 fails
function getUser(id) {
  const delay = id === 1 ? 1500 : 400;
  return new Promise((resolve, reject) =>
    setTimeout(() => (id === 3 ? reject(new Error("404")) : resolve({ id, name: ["", "Anita", "Ravi"][id] })), delay)
  );
}

function Profile({ userId }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let ignore = false;
    setStatus("loading");
    console.log("effect: load user", userId);
    getUser(userId)
      .then((data) => {
        if (ignore) return console.log("ignored stale response for user", userId);
        setUser(data);
        setStatus("done");
      })
      .catch(() => !ignore && setStatus("error"));
    return () => {
      ignore = true;
      console.log("cleanup for user", userId);
    };
  }, [userId]);

  if (status === "loading") return <p>Loading user {userId}…</p>;
  if (status === "error") return <p>Couldn't load user {userId}.</p>;
  return <h3>👤 {user.name}</h3>;
}

export default function App() {
  const [id, setId] = useState(1);
  return (
    <div>
      <p>Click User 1, then quickly User 2: the slow answer for user 1 is ignored.</p>
      {[1, 2, 3].map((n) => (
        <button key={n} onClick={() => setId(n)} style={{ marginRight: 6 }}>
          User {n}
        </button>
      ))}
      <Profile userId={id} />
    </div>
  );
}
```

## Common mistakes
- Missing dependencies: the effect uses `userId` but doesn't re-run when it changes.
- Setting state that is also a dependency, which loops forever.
- No cleanup, so a slow old response overwrites the new data (a race condition).
- Using effects for things you can calculate during render. Effects are for syncing with the outside world.
- In development, StrictMode runs effects twice on purpose to find missing cleanups.

## Explain it in an interview
> useEffect syncs a component with something outside React, like an API. It runs after paint and re-runs when its dependencies change. For data fetching I track loading and error state, list every value the effect uses as a dependency, and return a cleanup that ignores or aborts the old request, so a slow response for a previous id can't overwrite the current one. In bigger apps I'd use React Query for caching and retries.
