## Debounce, Throttle, Memoization & Currying
These are function patterns built on closures and higher-order functions. Interviewers often ask you to write them from scratch, and they are used in real apps to make search boxes, scroll handlers and heavy calculations faster.
---
### 🔹 Debounce ⭐
> Debounce delays running a function until the user has stopped triggering it for a set time. Every new call resets the timer, so the function runs only once after the activity stops. Used for search inputs, auto-save and window resize.
```js
function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId); // cancel the previous call
    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

const search = debounce((text) => fetchResults(text), 500);
input.addEventListener("input", (e) => search(e.target.value));
// Typing "react" fast → only one API call, 500ms after the last key
```
---
### 🔹 Throttle ⭐
> Throttle makes a function run at most once in a set time period, no matter how many times it is triggered. Used for scroll, mousemove, resize and button spam protection.
```js
function throttle(fn, limit) {
  let waiting = false;
  return function (...args) {
    if (waiting) return; // ignore calls during the wait
    fn.apply(this, args);
    waiting = true;
    setTimeout(() => {
      waiting = false;
    }, limit);
  };
}

const onScroll = throttle(() => console.log(window.scrollY), 200);
window.addEventListener("scroll", onScroll);
// Runs at most 5 times per second while scrolling
```
---
### ⚖️ Debounce vs Throttle
| Debounce | Throttle |
| Runs once after calls stop | Runs at regular intervals during calls |
| Waits for a pause | Limits the rate |
| Search box, auto-save, resize end | Scroll, mousemove, infinite scroll |
| Typing 10 keys fast → 1 call | Scrolling 2s with 500ms limit → ~4 calls |
---
### 🔹 Memoization ⭐
> Memoization caches the result of a function for given inputs. When it is called again with the same inputs, it returns the saved result instead of recalculating. It works best for pure functions with expensive work.
```js
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const slowSquare = (n) => {
  for (let i = 0; i < 1e8; i++) {} // heavy work
  return n * n;
};
const fastSquare = memoize(slowSquare);
fastSquare(9); // slow the first time
fastSquare(9); // instant (from cache)
```
- React uses the same idea in useMemo, useCallback and React.memo.
---
### 🔹 Currying ⭐
> Currying transforms a function that takes many arguments into a chain of functions that each take one argument: f(a, b, c) becomes f(a)(b)(c). It is built on closures and helps create reusable, pre-configured functions.
```js
// Manual currying
const add = (a) => (b) => (c) => a + b + c;
add(1)(2)(3); // 6

// Reusable pre-configured function
const discount = (percent) => (price) => price - (price * percent) / 100;
const tenOff = discount(10);
tenOff(500); // 450
```
---
### 🔹 Generic curry() Function
> A generic curry collects arguments until it has as many as the original function expects (fn.length), then calls it.
```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...next) => curried.apply(this, [...args, ...next]);
  };
}

const sum3 = (a, b, c) => a + b + c;
const curriedSum = curry(sum3);
curriedSum(1)(2)(3); // 6
curriedSum(1, 2)(3); // 6
curriedSum(1)(2, 3); // 6
```
---
### 🔹 Infinite Currying (popular question)
```js
function sum(a) {
  return function (b) {
    if (b === undefined) return a;
    return sum(a + b);
  };
}
sum(1)(2)(3)(4)(); // 10
```
---
### 🔹 once()
> once() wraps a function so it can run only one time; later calls return the first result. Useful for initialisation and payment buttons.
```js
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const init = once(() => console.log("App initialised"));
init(); // logs
init(); // does nothing
```
---
### 🎯 Interview Questions
- What is debouncing? Write a debounce function. → Delay the call until activity stops; reset a setTimeout on each call.
- What is throttling? Write a throttle function. → Allow at most one call per time window using a flag or timestamp.
- When would you use debounce vs throttle? → Debounce for search/auto-save; throttle for scroll/mousemove.
- What is memoization and when is it useful? → Caching results by input; for expensive pure functions.
- What is currying? Implement sum(1)(2)(3). → Turning f(a, b, c) into f(a)(b)(c) using closures.
- Which JavaScript concept makes all of these work? → Closures (the returned function remembers timerId, cache or args).
### ✍️ Practice Task
- Add a debounced search to an input that logs the query 400ms after typing stops.
- Throttle a scroll listener and count how many times it runs.
- Memoize a recursive Fibonacci function and compare the speed for fib(40).
- Implement curry(fn) and test it with 1, 2 and 3 argument groups.
