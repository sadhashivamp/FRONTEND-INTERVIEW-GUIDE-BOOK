## Polyfills
A polyfill is our own implementation of a built-in feature, written for browsers that don't support it. In interviews, writing polyfills for map, filter, reduce, bind and Promise.all is a very common way to test closures, this and prototypes.
---
### 🔹 Polyfill ⭐
> A polyfill is code that adds a missing feature to older environments by implementing it with features that already exist. We usually check if the feature is missing first, then add it to the prototype.
```js
if (!Array.prototype.myMap) {
  Array.prototype.myMap = function () { /* ... */ };
}
// In interviews we use names like myMap so we don't overwrite the real one
```
---
### 🔹 Array.prototype.map() ⭐
> map calls the callback with (element, index, array) and returns a new array of the results. Inside the polyfill, this is the array it was called on.
```js
Array.prototype.myMap = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }
  return result;
};

[1, 2, 3].myMap((n) => n * 2); // [2, 4, 6]
```
---
### 🔹 Array.prototype.filter()
> filter returns a new array with only the elements for which the callback returns a truthy value.
```js
Array.prototype.myFilter = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

[1, 2, 3, 4].myFilter((n) => n % 2 === 0); // [2, 4]
```
---
### 🔹 Array.prototype.reduce() ⭐
> reduce runs the callback with an accumulator. If no initial value is given, the first element becomes the accumulator and the loop starts from index 1. Reducing an empty array without an initial value throws a TypeError.
```js
Array.prototype.myReduce = function (callback, initialValue) {
  let i = 0;
  let acc = initialValue;

  if (arguments.length < 2) {
    if (this.length === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    acc = this[0];
    i = 1;
  }

  for (; i < this.length; i++) {
    acc = callback(acc, this[i], i, this);
  }
  return acc;
};

[1, 2, 3, 4].myReduce((sum, n) => sum + n, 0); // 10
```
---
### 🔹 Array.prototype.forEach()
```js
Array.prototype.myForEach = function (callback, thisArg) {
  for (let i = 0; i < this.length; i++) {
    if (i in this) callback.call(thisArg, this[i], i, this);
  }
};
```
---
### 🔹 Function.prototype.bind() ⭐
> bind returns a new function with this fixed to the given object, and optional arguments pre-filled (partial application).
```js
Function.prototype.myBind = function (context, ...boundArgs) {
  const fn = this; // the original function
  return function (...args) {
    return fn.apply(context, [...boundArgs, ...args]);
  };
};

const user = { name: "Chinna" };
function greet(greeting, mark) {
  return `${greeting}, ${this.name}${mark}`;
}
const hi = greet.myBind(user, "Hi");
hi("!"); // "Hi, Chinna!"
```
---
### 🔹 Function.prototype.call() & apply()
> To call a function with a chosen this, we temporarily attach it to the context object as a unique Symbol key, call it, then remove it.
```js
Function.prototype.myCall = function (context = globalThis, ...args) {
  const key = Symbol("fn");
  context[key] = this;
  const result = context[key](...args);
  delete context[key];
  return result;
};

Function.prototype.myApply = function (context = globalThis, args = []) {
  return this.myCall(context, ...args);
};
```
---
### 🔹 Promise.all() ⭐
> Promise.all resolves with an array of results in the same order as the input, and rejects as soon as any promise rejects. Non-promise values are treated as resolved.
```js
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;
    if (promises.length === 0) return resolve([]);

    promises.forEach((p, index) => {
      Promise.resolve(p)
        .then((value) => {
          results[index] = value; // keep the original order
          completed++;
          if (completed === promises.length) resolve(results);
        })
        .catch(reject); // fail fast
    });
  });
}

promiseAll([Promise.resolve(1), 2, fetchUser()]).then(console.log);
```
---
### 🔹 Promise.race() & Promise.allSettled()
```js
function promiseRace(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach((p) => Promise.resolve(p).then(resolve, reject));
  });
}

function promiseAllSettled(promises) {
  return Promise.all(
    promises.map((p) =>
      Promise.resolve(p)
        .then((value) => ({ status: "fulfilled", value }))
        .catch((reason) => ({ status: "rejected", reason })),
    ),
  );
}
```
---
### 🔹 Array.prototype.flat()
```js
function flatten(arr, depth = 1) {
  return depth > 0
    ? arr.reduce(
        (acc, item) =>
          acc.concat(Array.isArray(item) ? flatten(item, depth - 1) : item),
        [],
      )
    : arr.slice();
}

flatten([1, [2, [3, [4]]]], Infinity); // [1, 2, 3, 4]
```
---
### 🔹 Deep Clone (without structuredClone)
```js
function deepClone(value) {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(deepClone);
  const copy = {};
  for (const key of Object.keys(value)) {
    copy[key] = deepClone(value[key]);
  }
  return copy;
}
```
---
### 🎯 Interview Questions
- What is a polyfill? → An implementation of a built-in feature for environments that lack it.
- Why do we use a normal function (not an arrow) when adding to a prototype? → We need this to be the array or function it was called on; arrow functions don't have their own this.
- Write a polyfill for map / filter / reduce.
- Write a polyfill for bind. → Return a function that calls the original with apply(context, [...boundArgs, ...args]).
- Write a polyfill for Promise.all. How do you keep the order? → Store each result at its index and resolve when the count equals the length.
- What is the difference between a polyfill and a transpiler (Babel)? → A polyfill adds missing APIs at runtime; a transpiler rewrites new syntax into older syntax at build time.
### ✍️ Practice Task
- Write myMap, myFilter and myReduce without looking, then test them against the real methods.
- Write myBind and check it works with partial arguments.
- Write promiseAll and test it with one promise that rejects.
- Write a flatten function that supports any depth.
