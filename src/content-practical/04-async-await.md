---
id: async-await-checkout
title: Promises and async/await in a real feature: loading a dashboard
tech: javascript
topic: async-await-fetch-api
minutes: 6
summary: Load a user, then their orders and offers in parallel, with loading and error handling, the way real dashboards do.
---
## Where you see it
When you open your Amazon or Swiggy account page, the app needs your profile first, and then it can load your orders and offers. Some requests depend on others, some can run at the same time, and any of them can fail.
- Dashboards that combine several APIs
- Checkout: validate cart → create order → start payment
- Any "loading…", "error, retry" screen

## Understand the flow
```flow
Show "Loading…" | before any request :: Set loading = true so the user sees something immediately.
await getUser() | must finish first :: We need the user id for the next calls, so these are sequential.
!info Start getOrders(id) and getOffers(id) together | Promise.all :: They don't depend on each other, so running them in parallel saves time: 300 ms + 300 ms becomes about 300 ms.
?Did every request succeed? :: Promise.all rejects as soon as one promise rejects.
YES: Render the dashboard | profile, orders, offers || NO: catch the error | show a message with a Retry button :: try/catch around await handles errors like synchronous code.
finally: hide the loader | runs in both cases :: finally is the right place for cleanup like loading = false.
```

## Build it step by step
### Step 1: Sequential where you must
```js
const user = await getUser(); // next calls need user.id
```
### Step 2: Parallel where you can
```js
const [orders, offers] = await Promise.all([getOrders(user.id), getOffers(user.id)]);
```
### Step 3: Handle errors and loading
```js
async function loadDashboard() {
  showLoader(true);
  try {
    const user = await getUser();
    const [orders, offers] = await Promise.all([getOrders(user.id), getOffers(user.id)]);
    render({ user, orders, offers });
  } catch (err) {
    showError("Couldn't load your dashboard. Try again.");
  } finally {
    showLoader(false);
  }
}
```
### Step 4: When some parts may fail, use allSettled
```js
const [orders, offers] = await Promise.allSettled([getOrders(id), getOffers(id)]);
// show orders even if offers failed
```

## Try it
```js
const wait = (ms, value, fail) =>
  new Promise((resolve, reject) => setTimeout(() => (fail ? reject(new Error(fail)) : resolve(value)), ms));

const getUser = () => wait(300, { id: 7, name: "Chinna" });
const getOrders = (id) => wait(300, ["Order #101", "Order #102"]);
const getOffers = (id) => wait(300, ["10% off on books"]);

async function loadDashboard() {
  console.time("dashboard");
  console.log("Loading…");
  try {
    const user = await getUser();
    const [orders, offers] = await Promise.all([getOrders(user.id), getOffers(user.id)]);
    console.log("Hi", user.name, { orders, offers });
  } catch (err) {
    console.log("Error:", err.message);
  } finally {
    console.timeEnd("dashboard"); // about 600 ms, not 900 ms
  }
}

loadDashboard();
```

## Common mistakes
- Awaiting independent calls one by one (slow). Start them together with Promise.all.
- Using `await` inside `forEach`: forEach doesn't wait. Use `for...of` for sequential or `Promise.all(arr.map(...))` for parallel.
- Forgetting try/catch: an unhandled rejection leaves the loader spinning forever.
- Not checking `response.ok` with fetch: fetch only rejects on network errors, not on 404 or 500.

## Explain it in an interview
> async/await is syntax over promises that lets async code read top to bottom. I await calls that depend on each other, and run independent ones in parallel with Promise.all. I wrap it in try/catch/finally so errors show a retry message and the loader always stops, and I use allSettled when partial results are still useful.
