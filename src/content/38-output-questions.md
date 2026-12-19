## Tricky Output Questions
"What will this print?" questions mix several concepts at once: types, coercion, hoisting, closures, this and the event loop. Predict the output before reading the answer, then check why. Every answer here was run and verified.
---
### ❓ 1. typeof Surprises
```js
console.log(typeof null, typeof NaN, typeof [], typeof function () {});
// Output: object number object function
```
> typeof null is "object" (an old JavaScript bug), NaN is of type number, and arrays are objects. Functions are the only objects typeof reports as "function".
---
### ❓ 2. + with Strings and Arrays ⭐
```js
console.log([] + [], [] + {}, 1 + "1" - 1, "3" * "4", true + 1);
// Output: "" "[object Object]" 10 12 2
```
> + with a string joins strings, so [] becomes "" and {} becomes "[object Object]". 1 + "1" is "11", then - converts it back to a number: 10. *, - and / always convert to numbers. true becomes 1.
---
### ❓ 3. Equality Traps ⭐
```js
console.log(0.1 + 0.2 === 0.3, NaN === NaN, [1, 2] == "1,2", null == 0, null >= 0);
// Output: false false true false true
```
> Floating point makes 0.1 + 0.2 = 0.30000000000000004. NaN never equals itself. The array becomes "1,2" with ==. null == 0 is false because null only loosely equals undefined, but >= converts null to 0, so null >= 0 is true.
---
### ❓ 4. Hoisting
```js
console.log(a);
var a = 5;
console.log(b());
function b() { return "hoisted"; }
// Output: undefined, "hoisted"
```
> var a is hoisted with the value undefined. Function declarations are hoisted completely, so b() works before its line.
---
### ❓ 5. TDZ
```js
let x = 1;
{
  console.log(typeof x);
}
try { console.log(y); let y = 2; } catch (e) { console.log(e.name); }
// Output: number, ReferenceError
```
> Inside the block, x refers to the outer x. y is in the Temporal Dead Zone until its let line runs, so accessing it throws a ReferenceError.
---
### ❓ 6. var in a Loop with setTimeout ⭐
```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));
// Output: 3 3 3
```
> var creates one shared i. By the time the timers run, the loop has finished and i is 3. With let, each iteration gets its own i and it prints 0 1 2.
---
### ❓ 7. this in Arrow vs Normal Functions ⭐
```js
class Timer {
  constructor() { this.name = "T"; }
  arrow() { return (() => this.name)(); }
  normal() { return (function () { return typeof this; })(); }
}
const t = new Timer();
console.log(t.arrow(), t.normal());

const lost = t.arrow;
lost();
// Output: "T" "undefined", then TypeError
```
> The arrow function takes this from arrow(), which is t. The inner normal function is called on its own, so this is undefined (class code runs in strict mode). Storing the method in a variable loses its object, so this is undefined and this.name throws a TypeError.
---
### ❓ 8. Event Loop Order ⭐
```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
queueMicrotask(() => console.log("4"));
(async () => { console.log("5"); await null; console.log("6"); })();
console.log("7");
// Output: 1 5 7 3 4 6 2
```
> Synchronous code runs first: 1, then 5 (an async function runs synchronously until its first await), then 7. Then all microtasks in order: 3, 4, 6. The setTimeout macrotask runs last: 2.
---
### ❓ 9. Promise Executor Runs Immediately
```js
const p = new Promise((resolve) => {
  console.log("A");
  resolve("B");
  console.log("C");
});
p.then(console.log);
console.log("D");
// Output: A C D B
```
> The function passed to new Promise runs synchronously, and resolve() does not stop it, so A and C print first. .then callbacks always run later as microtasks, after D.
---
### ❓ 10. Promise Chain with an Error
```js
Promise.resolve(1)
  .then((v) => v + 1)
  .then((v) => { throw new Error("x" + v); })
  .then(() => console.log("skipped"))
  .catch((e) => e.message)
  .then((v) => console.log(v));
// Output: x2
```
> The thrown error skips every .then until the next .catch. catch returns "x2", which becomes a normal value for the next .then.
---
### ❓ 11. References vs Copies
```js
const a = { n: 1 };
const b = a;
b.n = 2;
const c = { ...a };
c.n = 3;
console.log(a.n, b.n, c.n, a === b, a === c);
// Output: 2 2 3 true false
```
> b points to the same object as a, so changing b changes a. Spread creates a new object, so c is independent.
---
### ❓ 12. Array length Tricks
```js
const arr = [1, 2, 3];
arr[10] = 11;
console.log(arr.length, arr[5]);

const nums = [1, 2, 3];
nums.length = 0;
console.log(nums);
// Output: 11 undefined, then []
```
> Writing to index 10 makes length 11 and leaves empty slots in between. Setting length to 0 clears the array.
---
### ❓ 13. map(parseInt) ⭐
```js
console.log([1, 2, 3].map(parseInt));
// Output: [1, NaN, NaN]
```
> map passes (value, index), so the calls are parseInt(1, 0), parseInt(2, 1) and parseInt(3, 2). Radix 0 means default (base 10) → 1. Radix 1 is invalid → NaN. "3" is not a valid digit in base 2 → NaN. Use .map(Number) instead.
---
### ❓ 14. Closures Keep Separate State
```js
function counter() {
  let count = 0;
  return { inc: () => ++count, get: () => count };
}
const c1 = counter();
const c2 = counter();
c1.inc(); c1.inc(); c2.inc();
console.log(c1.get(), c2.get());
// Output: 2 1
```
> Each call to counter() creates a new count variable, so c1 and c2 have their own private state.
---
### ❓ 15. Objects as Object Keys
```js
const key1 = { id: 1 };
const key2 = { id: 2 };
const store = {};
store[key1] = "first";
store[key2] = "second";
console.log(store[key1], Object.keys(store));
// Output: "second" ["[object Object]"]
```
> Object keys are converted to strings, and every plain object becomes "[object Object]", so both keys are the same and the second value overwrites the first. Use a Map to use objects as keys.
---
### ❓ 16. Weird but Classic
```js
console.log(Math.max(), Math.min(), [] == ![], "b" + "a" + +"a" + "a");
// Output: -Infinity Infinity true "baNaNa"
```
> Math.max() with no arguments returns -Infinity (and Math.min() returns Infinity). ![] is false, and [] == false converts both sides to 0. +"a" is NaN, which gets joined into the string.
---
### ❓ 17. Prototype Methods
```js
function Person(name) { this.name = name; }
Person.prototype.getName = function () { return this.name; };
const p1 = new Person("A");
console.log(p1.getName(), p1.hasOwnProperty("getName"), "getName" in p1);
// Output: "A" false true
```
> getName lives on the prototype, not on p1 itself, so hasOwnProperty is false. The in operator also checks the prototype chain, so it is true.
---
### ❓ 18. Strings Are Immutable
```js
const str = "hello";
str[0] = "H";
console.log(str, str.toUpperCase(), str);
// Output: hello HELLO hello
```
> Strings cannot be changed in place; the assignment is ignored. String methods return a new string and leave the original unchanged.
---
### ❓ 19. forEach Returns undefined
```js
let count = 0;
const result = [1, 2, 3].forEach((n) => (count += n));
console.log(result, count);
// Output: undefined 6
```
> forEach always returns undefined. Use map if you need a new array or reduce for a total.
---
### ❓ 20. async Always Returns a Promise
```js
async function f() { return 1; }
console.log(f());
f().then((v) => console.log(v));
// Output: Promise {<fulfilled>: 1}, then 1
```
> An async function wraps its return value in a promise. Use await or .then() to get the value.
---
### ✍️ Practice Task
- Cover the answers and predict each output, then run them in the browser console.
- For every one you got wrong, go back to its topic page and reread that concept.
- Write three new output questions of your own that combine two concepts.
