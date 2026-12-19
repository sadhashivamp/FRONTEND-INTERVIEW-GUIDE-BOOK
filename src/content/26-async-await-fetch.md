## async/await & Fetch API
async/await is a cleaner way to write promise-based code so it reads like normal top-to-bottom code. The Fetch API is the browser's built-in way to call servers, and it returns promises.
---
### 🔹 Callback Hell
> Callback hell is deeply nested callbacks, where each async step is written inside the previous one. It is hard to read, debug and handle errors. Promises and async/await solve this.
```js
getUser(1, (user) => {
  getOrders(user.id, (orders) => {
    getDetails(orders[0], (details) => {
      console.log(details); // pyramid of doom
    });
  });
});
```
---
### 🔹 async Function ⭐
> An async function always returns a promise. If it returns a normal value, that value is wrapped in a resolved promise. If it throws, the promise is rejected.
```js
async function getNumber() {
  return 42;
}
getNumber().then(console.log); // 42
getNumber() instanceof Promise; // true
```
---
### 🔹 await ⭐
> await pauses the async function until the promise settles, then gives back the fulfilled value (or throws the rejection error). It only pauses that function, not the whole program, and can only be used inside async functions (or at the top level of a module).
```js
async function showUser() {
  console.log("1");
  const user = await getUser(1); // waits here
  console.log("3", user);
}
showUser();
console.log("2"); // runs while showUser is waiting
// 1, 2, 3
```
---
### 🔹 Error Handling with try/catch ⭐
> With async/await we handle rejected promises using try/catch, just like normal errors. finally runs either way, which is useful for hiding loaders.
```js
async function loadUser() {
  setLoading(true);
  try {
    const user = await getUser(1);
    setUser(user);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}
```
---
### 🔹 Sequential vs Parallel ⭐
> Using await one after another runs tasks in sequence (slow when they don't depend on each other). Start them together and use Promise.all to run them in parallel.
```js
// ❌ Sequential: ~2s total (1s + 1s)
const users = await getUsers();
const posts = await getPosts();

// ✅ Parallel: ~1s total
const [users2, posts2] = await Promise.all([getUsers(), getPosts()]);
```
---
### 🔹 await in Loops
> forEach does not wait for async callbacks. Use for...of for one-by-one processing, or map + Promise.all for parallel processing.
```js
// ❌ forEach does not wait
ids.forEach(async (id) => await save(id));
console.log("done"); // runs before the saves finish

// ✅ one by one
for (const id of ids) {
  await save(id);
}

// ✅ all at once
await Promise.all(ids.map((id) => save(id)));
```
---
### 🔹 Fetch API ⭐
> fetch(url, options) sends an HTTP request and returns a promise that resolves to a Response object. We then call response.json() (also a promise) to read the body.
```js
async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();
  return data;
}
```
---
### 🔹 fetch Does Not Reject on HTTP Errors ⭐
> fetch only rejects on network failures. A 404 or 500 still resolves, so we must check response.ok (true for status 200–299) and throw ourselves.
```js
async function getUser(id) {
  const res = await fetch(`/api/users/${id}`);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json();
}
```
---
### 🔹 POST Request with fetch
> To send data, pass method, headers and a JSON string body in the options object.
```js
const res = await fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Chinna", role: "Frontend" }),
});
const created = await res.json();
```
---
### 🔹 AbortController
> AbortController cancels a fetch request. It is used to cancel old search requests or to clean up in React useEffect when a component unmounts.
```js
const controller = new AbortController();

fetch("/api/search?q=react", { signal: controller.signal })
  .then((res) => res.json())
  .catch((err) => {
    if (err.name === "AbortError") console.log("Request cancelled");
  });

controller.abort(); // cancel it

// React cleanup
useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal });
  return () => controller.abort();
}, [url]);
```
---
### ⚖️ Promise .then() vs async/await
| .then() chaining | async/await |
| Callback style chain | Reads like synchronous code |
| .catch() for errors | try/catch for errors |
| Harder with many steps | Easy to use variables between steps |
| Both use promises underneath | Both use promises underneath |
---
### ⚠️ Output Question
```js
async function test() {
  console.log("A");
  await null;
  console.log("B");
}
console.log("1");
test();
console.log("2");
// 1, A, 2, B → code after await runs as a microtask
```
---
### 🎯 Interview Questions
- What does an async function return? → Always a promise.
- What happens to the code after await? → It is paused and resumes as a microtask once the promise settles.
- How do you handle errors with async/await? → try/catch (and finally for cleanup).
- Does fetch reject on a 404? → No. It only rejects on network errors; check response.ok.
- How do you run two API calls in parallel? → Promise.all([callA(), callB()])
- Why doesn't await work inside forEach? → forEach ignores the returned promises; use for...of or Promise.all with map.
- How do you cancel a fetch request? → AbortController and its signal.
### ✍️ Practice Task
- Fetch users from jsonplaceholder, show a loading state, and handle errors with try/catch.
- Rewrite a .then() chain with three steps using async/await.
- Build a search box that cancels the previous request with AbortController.
