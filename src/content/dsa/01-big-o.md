## DSA Introduction & Big O
Start here. Before solving problems, learn how to measure a solution: how its time and memory grow when the input grows. Every interviewer will ask "what is the complexity?"
---
### 🔹 What is DSA?
> Data Structures are ways to store and organize data (array, map, stack, queue, linked list, tree, graph). Algorithms are step-by-step methods to solve a problem using that data (search, sort, traverse). Choosing the right structure makes the algorithm fast.
---
### 🔹 Big O Notation ⭐
> Big O describes how the running time or memory of an algorithm grows as the input size n grows, usually in the worst case. We drop constants and smaller terms: O(2n + 5) becomes O(n).
| Big O | Name | Example | n = 1000 → steps |
| O(1) | Constant | arr[i], map.get(k) | 1 |
| O(log n) | Logarithmic | Binary search | ~10 |
| O(n) | Linear | Single loop | 1,000 |
| O(n log n) | Linearithmic | Merge sort, arr.sort() | ~10,000 |
| O(n²) | Quadratic | Nested loops | 1,000,000 |
| O(2ⁿ) | Exponential | All subsets, naive fib | huge |
---
### 🧪 Examples
```js
// O(1): same work for any size
const first = (arr) => arr[0];

// O(n): one loop
function sum(arr) {
  let total = 0;
  for (const n of arr) total += n;
  return total;
}

// O(n²): loop inside loop
function hasDuplicate(arr) {
  for (let i = 0; i < arr.length; i++)
    for (let j = i + 1; j < arr.length; j++)
      if (arr[i] === arr[j]) return true;
  return false;
}

// O(log n): input halves each step
function halves(n) {
  let steps = 0;
  while (n > 1) { n = Math.floor(n / 2); steps++; }
  return steps;
}

// O(n + m): two separate inputs, two separate loops
function printBoth(a, b) { a.forEach((x) => console.log(x)); b.forEach((x) => console.log(x)); }
```
---
### 🔹 Space Complexity
> Space complexity is the extra memory an algorithm uses as input grows (not counting the input itself). Creating a new array of size n is O(n); a few variables is O(1); recursion depth d uses O(d) stack space.
---
### 🔹 Rules to Calculate Big O
1. Drop constants: O(2n) → O(n)
1. Drop smaller terms: O(n² + n) → O(n²)
1. Sequential steps add: loop A then loop B → O(a + b)
1. Nested steps multiply: loop inside loop → O(a × b)
1. Hidden loops count: includes, indexOf, slice, spread, shift inside a loop add another O(n)
---
### 🔹 Hidden Costs of JS Methods ⭐
| Method | Time |
| push, pop, arr[i], map.get, set.has | O(1) |
| shift, unshift, splice, includes, indexOf | O(n) |
| slice, concat, spread [...arr], map, filter, reduce | O(n) |
| sort | O(n log n) |
| Object.keys(obj) | O(keys) |
```js
// ❌ Looks O(n) but is O(n²): includes is a loop
const result = [];
for (const x of arr) if (!result.includes(x)) result.push(x);

// ✅ O(n) with a Set
const unique = [...new Set(arr)];
```
---
### 🔹 Data Structures to Learn (in this order)
1. Arrays & Strings
1. Hash Map / Set
1. Two Pointers & Sliding Window (techniques)
1. Stack & Queue
1. Linked List
1. Recursion & Backtracking
1. Sorting & Binary Search
1. Trees & BST
1. Dynamic Programming basics
1. Patterns Cheat Sheet (revision)
---
### ❓ Find the Complexity
```js
// What is the time complexity of each?
// A
for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) {}
// B
for (let i = 1; i < n; i *= 2) {}
// C
for (let i = 0; i < n; i++) for (let j = i; j < n; j++) {}
// D
arr.forEach((x) => arr.indexOf(x));
```
> A → O(n), the inner loop is a constant 5. B → O(log n), i doubles each step. C → O(n²), about n²/2 steps. D → O(n²), indexOf is a hidden loop inside forEach.
---
### 🎯 Interview Questions
- What is Big O? Why do we drop constants? → A way to describe how time or memory grows with input size. Constants don't change the growth rate for large n, so O(2n) and O(n) grow the same way.
- Difference between time and space complexity? → Time complexity counts the steps; space complexity counts the extra memory used, both as functions of n.
- Best, average and worst case: which does Big O usually describe? → In interviews Big O usually means the worst case (an upper bound), unless you say average case, like hash map lookups.
- Why is O(n log n) better than O(n²) for large inputs? → For n = 1,000,000, n log n is about 20 million steps while n² is a trillion.
### ✍️ Practice Task
- Take 5 functions you wrote at work and write their time and space complexity.
