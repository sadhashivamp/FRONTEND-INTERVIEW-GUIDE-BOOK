## Timers
Timers let us run code later or repeatedly. They are not part of the JavaScript engine itself — they are Web APIs provided by the browser (and by Node.js).
---
### 🔹 setTimeout
> setTimeout runs a function once after a given delay in milliseconds. It returns a timer ID that can be used to cancel it.
```js
const id = setTimeout(() => {
  console.log("Runs after 2 seconds");
}, 2000);
```
---
### 🔹 clearTimeout
> clearTimeout cancels a setTimeout before it runs, using its timer ID.
```js
const id = setTimeout(() => console.log("never"), 1000);
clearTimeout(id);
```
---
### 🔹 setInterval
> setInterval runs a function again and again, with a fixed delay between each run, until it is stopped.
```js
let count = 0;
const timer = setInterval(() => {
  count++;
  console.log(count);
  if (count === 3) clearInterval(timer); // stop after 3
}, 1000);
```
---
### 🔹 clearInterval
> clearInterval stops a running setInterval using its timer ID.
---
### 🔹 setTimeout with 0 delay ⭐
> setTimeout(fn, 0) does not run immediately. The callback is sent to the macrotask (callback) queue and runs only after the call stack is empty and all microtasks (promises) are done.
```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// Output: A D C B
```
---
### 🔹 Minimum Delay
> The delay is the minimum time, not the exact time. If the call stack is busy, the callback waits longer.
---
### 🔹 Passing Arguments
> Extra arguments after the delay are passed to the callback.
```js
setTimeout((name) => console.log("Hi " + name), 1000, "Chinna");
```
---
### 🔹 Classic Interview Question: var in a Loop ⭐
```js
for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
// 4 4 4 → var is shared (one variable for all)

for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
// 1 2 3 → let creates a new variable for each iteration
```
---
### 🔹 setInterval vs Recursive setTimeout
> Recursive setTimeout waits for the previous run to finish before scheduling the next one, so it gives more accurate gaps than setInterval when the task takes time.
```js
function poll() {
  console.log("checking...");
  setTimeout(poll, 2000);
}
poll();
```
---
### 🎯 Interview Questions
- What is the difference between setTimeout and setInterval?
- Does setTimeout(fn, 0) run immediately? Why not?
- Output of a for loop with var and setTimeout? How do you fix it?
- Are timers part of JavaScript or the browser?
- How do you stop a setInterval?
### ✍️ Practice Task
- Build a countdown timer from 10 to 0 using setInterval.
- Fix the var loop problem in two ways: using let and using a closure (IIFE).
