## Promises
A Promise is an object used to handle asynchronous operations that take time and return a result later.
---
### 🔄 The 3 Promise States
1. Pending 👉 Work is still going on (not finished yet)
1. Fulfilled 👉 Work finished successfully
1. Rejected 👉 Work finished with an error
---
### 🔹 Promise
> A Promise is an object used to handle asynchronous operations that take time and return a result later.
```js
const paymentProcess = new Promise((resolve, reject) => {
  let success = true;
  if (success) {
    resolve("Payment Successful");
  } else {
    reject("Payment Failed");
  }
});

paymentProcess
  .then((result) => console.log(result))
  .catch((error) => console.log(error));
```
---
### 🔹 Promise States
> A Promise can be in one of three states: pending, fulfilled, or rejected.
---
### 🔹 Pending
> Pending means the asynchronous work is still running and no result is available yet.
```js
const pendingPromise = new Promise((resolve, reject) => {});
console.log(pendingPromise); // Promise { <pending> }
```
---
### 🔹 Fulfilled
> Fulfilled means the asynchronous work completed successfully and returned a result.
```js
const fulfilledPromise = new Promise((resolve) => {
  resolve("Success");
});
fulfilledPromise.then((result) => console.log(result)); // Success
```
---
### 🔹 Rejected
> Rejected means the asynchronous work failed and returned an error.
```js
const rejectedPromise = new Promise((resolve, reject) => {
  reject("Failed");
});
rejectedPromise.catch((error) => console.log(error)); // Failed
```
---
### 🔹 then()
> then() is used to handle the success result of a fulfilled promise.
---
### 🔹 catch()
> catch() is used to handle errors when a promise is rejected.
---
### 🔹 finally()
> finally() runs after a promise is completed, whether it succeeds or fails.
---
### 🔹 Promise Chaining
> Promise chaining is calling multiple then() methods to run async operations one after another.
---
### 🔹 async
> async is used to declare a function that works with promises.
---
### 🔹 await
> await is used to pause execution until a promise finishes and returns a result.
---
### 🔹 Promise.all()
> Promise.all() runs multiple promises in parallel and returns results only if all of them succeed.
```js
async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  return res.json();
}

async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
}

Promise.all([getTodos(), getUsers()])
  .then(([todos, users]) => {
    console.log("todos", todos);
    console.log("users", users);
  })
  .catch((error) => console.log("Error:", error));
```
---
### 🔹 Promise.allSettled()
> Promise.allSettled() runs multiple promises and returns the result of each one, whether it succeeds or fails.
```js
async function getTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  if (!res.ok) throw new Error("Todos API failed");
  return res.json();
}

async function getUsers() {
  // ❌ wrong endpoint to force failure
  const res = await fetch("https://jsonplaceholder.typicode.com/userss");
  if (!res.ok) throw new Error("Users API failed");
  return res.json();
}

Promise.allSettled([getTodos(), getUsers()]).then((results) => {
  console.log(results);
  // [{ status: "fulfilled", value: [...] }, { status: "rejected", reason: Error }]
});
```
---
### 🔹 Promise.race()
> Promise.race() returns the result of the promise that finishes first, either success or failure.
```js
function fastAPI() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Fast API success"), 1000);
  });
}

function slowAPI() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Slow API success"), 3000);
  });
}

Promise.race([fastAPI(), slowAPI()])
  .then((result) => console.log(result)) // Fast API success
  .catch((error) => console.log("Error:", error));
```
---
### 🔹 Promise.any()
> Promise.any() returns the result of the first promise that succeeds and ignores failures until then.
```js
function apiFail1() {
  return Promise.reject("API 1 failed");
}
function apiFail2() {
  return Promise.reject("API 2 failed");
}
function apiSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("API 3 success"), 1000);
  });
}

Promise.any([apiFail1(), apiFail2(), apiSuccess()])
  .then((result) => console.log(result)) // API 3 success
  .catch((error) => console.log(error));
```
