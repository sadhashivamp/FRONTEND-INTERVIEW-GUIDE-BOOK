## Common Coding Questions
These are the JavaScript problems most often asked in frontend machine-coding and live-coding rounds. Try each one yourself first, then compare with the solution.
---
### 🔹 Reverse a String
> Write a function that reverses a string.
```js
const reverse = (str) => str.split("").reverse().join("");
// or: [...str].reverse().join("") → also handles emojis better

reverse("hello"); // "olleh"
```
---
### 🔹 Check Palindrome ⭐
> Return true if a string reads the same forwards and backwards, ignoring case and non-letters.
```js
function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0;
  let right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++;
    right--;
  }
  return true;
}

isPalindrome("Race car"); // true
isPalindrome("hello"); // false
```
---
### 🔹 Character / Word Frequency ⭐
> Count how many times each character appears in a string.
```js
function charCount(str) {
  return [...str].reduce((acc, ch) => {
    acc[ch] = (acc[ch] || 0) + 1;
    return acc;
  }, {});
}

charCount("hello"); // { h: 1, e: 1, l: 2, o: 1 }
```
---
### 🔹 First Non-Repeating Character
```js
function firstUnique(str) {
  const count = charCount(str); // from the question above
  for (const ch of str) {
    if (count[ch] === 1) return ch;
  }
  return null;
}

firstUnique("aabbcdd"); // "c"
```
---
### 🔹 Check Anagrams
> Two strings are anagrams if they use the same letters the same number of times.
```js
const sortStr = (s) => s.toLowerCase().split("").sort().join("");
const isAnagram = (a, b) => sortStr(a) === sortStr(b);

isAnagram("listen", "silent"); // true
```
---
### 🔹 Remove Duplicates ⭐
```js
const unique = (arr) => [...new Set(arr)];
unique([1, 2, 2, 3, 1]); // [1, 2, 3]

// Without Set
const unique2 = (arr) => arr.filter((item, i) => arr.indexOf(item) === i);
```
---
### 🔹 Find Max / Second Largest
```js
const max = (arr) => Math.max(...arr);

function secondLargest(arr) {
  let first = -Infinity;
  let second = -Infinity;
  for (const n of arr) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n > second && n < first) {
      second = n;
    }
  }
  return second;
}

secondLargest([10, 5, 20, 20, 8]); // 10
```
---
### 🔹 Flatten a Nested Array ⭐
```js
const flatten = (arr) =>
  arr.reduce((acc, item) => acc.concat(Array.isArray(item) ? flatten(item) : item), []);

flatten([1, [2, [3, [4]], 5]]); // [1, 2, 3, 4, 5]
// built-in: arr.flat(Infinity)
```
---
### 🔹 Flatten a Nested Object
> Turn a nested object into a single-level object with dot-separated keys.
```js
function flattenObject(obj, prefix = "") {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(acc, flattenObject(value, path));
    } else {
      acc[path] = value;
    }
    return acc;
  }, {});
}

flattenObject({ a: 1, b: { c: 2, d: { e: 3 } } });
// { a: 1, "b.c": 2, "b.d.e": 3 }
```
---
### 🔹 Group By
```js
function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const group = item[key];
    (acc[group] ||= []).push(item);
    return acc;
  }, {});
}

groupBy([{ n: "A", dept: "UI" }, { n: "B", dept: "API" }, { n: "C", dept: "UI" }], "dept");
// { UI: [A, C], API: [B] }
```
---
### 🔹 Chunk an Array
```js
function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
```
---
### 🔹 Two Sum ⭐
> Return the indexes of two numbers that add up to the target. A Map gives O(n) time.
```js
function twoSum(nums, target) {
  const seen = new Map(); // value → index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return null;
}

twoSum([2, 7, 11, 15], 9); // [0, 1]
```
---
### 🔹 Deep Equal
> Compare two values deeply, including nested objects and arrays.
```js
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) {
    return false;
  }
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => deepEqual(a[key], b[key]));
}

deepEqual({ x: [1, { y: 2 }] }, { x: [1, { y: 2 }] }); // true
```
---
### 🔹 Fibonacci & Factorial
```js
function fib(n) {
  let [a, b] = [0, 1];
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}
fib(10); // 55

const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));
factorial(5); // 120
```
---
### 🔹 Capitalize Each Word
```js
const titleCase = (str) =>
  str
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");

titleCase("frontend interview guide"); // "Frontend Interview Guide"
```
---
### 🔹 Sleep / Delay with Promises
```js
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  console.log("start");
  await sleep(1000);
  console.log("1 second later");
}
```
---
### 🔹 Retry a Failing API Call
```js
async function retry(fn, attempts = 3) {
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === attempts) throw err;
    }
  }
}

retry(() => fetch("/api/data").then((r) => r.json()), 3);
```
---
### 🔹 Event Emitter (Pub/Sub) ⭐
```js
class EventEmitter {
  #events = {};
  on(name, fn) {
    (this.#events[name] ||= []).push(fn);
    return () => this.off(name, fn); // unsubscribe function
  }
  off(name, fn) {
    this.#events[name] = (this.#events[name] || []).filter((f) => f !== fn);
  }
  emit(name, ...args) {
    (this.#events[name] || []).forEach((fn) => fn(...args));
  }
}

const bus = new EventEmitter();
const unsubscribe = bus.on("login", (user) => console.log("Hi", user));
bus.emit("login", "Chinna"); // Hi Chinna
unsubscribe();
```
---
### 🎯 Interview Questions
- What is the time complexity of your Two Sum solution? → O(n) time and O(n) space with a Map.
- Why might [...str].reverse() be better than split("")? → Spreading handles characters made of two code units, like emojis.
- How would you compare two objects for equality? → A recursive deepEqual (=== only compares references).
- How do you remove duplicates from an array of objects by id? → Use a Map keyed by id: [...new Map(arr.map((o) => [o.id, o])).values()]
### ✍️ Practice Task
- Solve each question above without looking, with a 10-minute timer.
- Add input checks (empty string, empty array) to three of the solutions.
- Write tests with console.assert for palindrome, chunk and twoSum.
