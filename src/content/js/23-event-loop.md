## Synchronous, Asynchronous & Event Loop
JavaScript is a single-threaded, synchronous language that uses the Event Loop to handle asynchronous operations.
---
### 🔹 Synchronous JavaScript
> Synchronous code executes one statement at a time in the order they appear. The next statement waits until the current one finishes.
```js
console.log("Start");
console.log("Middle");
console.log("End");
// Start, Middle, End
```
---
### 🔹 Asynchronous JavaScript
> Asynchronous code allows time-consuming tasks (like API calls, timers, and file operations) to run without blocking the main thread.
```js
console.log("Start");
setTimeout(() => {
  console.log("Timer");
}, 1000);
console.log("End");
// Start, End, Timer
```
---
### 🔹 Single Thread
> JavaScript has only one Call Stack, so it executes one task at a time.
---
### 🔹 Call Stack
> The Call Stack keeps track of function execution. Functions are pushed onto the stack when called and popped off when completed.
```js
function first() {
  second();
}
function second() {
  console.log("Hello");
}
first();
// Call Stack: first() → second() → console.log() → Stack Empty
```
---
### 🔹 Web APIs
> Web APIs are provided by the browser to handle asynchronous tasks such as setTimeout(), fetch(), and DOM events.
---
### 🔹 Callback Queue (Macrotask Queue)
> The Callback Queue stores completed asynchronous callbacks like setTimeout() until the Call Stack is empty.
---
### 🔹 Microtask Queue
> The Microtask Queue stores Promise callbacks (.then(), .catch(), .finally()) and queueMicrotask(). It has higher priority than the Callback Queue.
```js
console.log("Start");
Promise.resolve().then(() => {
  console.log("Promise");
});
console.log("End");
// Start, End, Promise
```
---
### 🔹 Event Loop
> The Event Loop continuously checks whether the Call Stack is empty. If it is, it first executes all Microtasks, then executes one Callback Queue task.
```js
console.log("1");
setTimeout(() => {
  console.log("2");
}, 0);
Promise.resolve().then(() => {
  console.log("3");
});
console.log("4");
// 1, 4, 3, 2
```
---
### 🔹 Blocking Code
> Blocking code prevents the execution of the next statement until the current task completes.
---
### 🔹 Non-Blocking Code
> Non-blocking code allows other tasks to continue executing while waiting for asynchronous operations.
---
### 🔄 Event Loop Flow
```text
JavaScript Code
        │
        ▼
   Call Stack
        │
        ▼
    Web APIs
        │
        ▼
 ┌─────────────────┐
 │ Microtask Queue │ ← Promise.then()
 └─────────────────┘
        │
        ▼
 ┌─────────────────┐
 │ Callback Queue  │ ← setTimeout()
 └─────────────────┘
        │
        ▼
    Event Loop
        │
        ▼
   Call Stack
```
---
### 🏁 Execution Priority
1. Call Stack
1. Microtask Queue → Promise.then(), Promise.catch(), Promise.finally(), queueMicrotask()
1. Callback Queue → setTimeout(), setInterval(), DOM Events
---
### ⚖️ Synchronous vs Asynchronous
| Synchronous | Asynchronous |
| Executes one task at a time | Doesn't block execution |
| Blocking | Non-blocking |
| Sequential execution | Executes later when ready |
---
### ⚖️ Call Stack vs Callback Queue
| Call Stack | Callback Queue |
| Executes functions | Stores async callbacks |
| LIFO | FIFO |
| Executes immediately | Waits until stack is empty |
---
### ⚖️ Callback Queue vs Microtask Queue
| Callback Queue | Microtask Queue |
| setTimeout() | Promise |
| setInterval() | queueMicrotask() |
| Lower priority | Higher priority |
---
### 📌 Most Asked Output Questions
```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// A, D, C, B
```
```js
console.log("Start");
setTimeout(() => console.log("Timeout"), 0);
Promise.resolve()
  .then(() => console.log("Promise 1"))
  .then(() => console.log("Promise 2"));
console.log("End");
// Start, End, Promise 1, Promise 2, Timeout
```
---
### ⭐ Quick Revision
- JavaScript is single-threaded.
- JavaScript is synchronous by default.
- Async operations use Web APIs.
- Call Stack executes functions.
- Event Loop checks if the Call Stack is empty.
- Microtask Queue (Promise) has higher priority.
- Callback Queue (setTimeout) executes after Microtasks.
- Promises run before setTimeout().
- Execution order: Call Stack → Microtask Queue → Callback Queue.
---
### 🎯 Interview Questions
- Is JavaScript synchronous or asynchronous? → Synchronous and single-threaded, but it can perform asynchronous operations using Web APIs and the Event Loop.
- What is the Event Loop? → It moves asynchronous callbacks from the queues to the Call Stack when the stack becomes empty.
- What is the Call Stack? → A data structure that manages function execution in JavaScript.
- What are Web APIs? → Browser-provided features that handle asynchronous operations like timers, fetch requests, and DOM events.
- What is the difference between Callback Queue and Microtask Queue? → The Microtask Queue has higher priority and executes before the Callback Queue.
- Why does Promise execute before setTimeout()? → Promise callbacks go to the Microtask Queue, which is processed before the Callback Queue, even if setTimeout() has a 0ms delay.
