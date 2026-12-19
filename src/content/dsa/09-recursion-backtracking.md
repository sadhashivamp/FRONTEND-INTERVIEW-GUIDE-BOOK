## Recursion & Backtracking
Recursion is a function calling itself on a smaller input. Backtracking is recursion that tries a choice, explores, then undoes the choice to try the next one.
---
### 🔹 Recursion ⭐
> Recursion solves a problem by solving a smaller version of the same problem. Every recursive function needs a base case (when to stop) and a recursive case (call itself with smaller input). Each call uses stack memory, so very deep recursion can cause a stack overflow.
```js
function countDown(n) {
  if (n === 0) return; // base case
  console.log(n);
  countDown(n - 1);    // recursive case
}
```
---
### ❓ 1. Factorial
```js
factorial(5); // → 120
```
```js
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
```
> n! = n × (n - 1)!, with 1 as the base case. Time O(n), Space O(n) for the call stack.
---
### ❓ 2. Sum of Array & Fast Power
```js
// Sum an array recursively, and compute x to the power n in O(log n).
sum([1, 2, 3, 4]); // → 10
power(2, 10); // → 1024
power(2, -2); // → 0.25
```
```js
const sum = (arr, i = 0) => (i === arr.length ? 0 : arr[i] + sum(arr, i + 1));

function power(x, n) {
  if (n === 0) return 1;
  if (n < 0) return 1 / power(x, -n);
  const half = power(x, Math.floor(n / 2));
  return n % 2 === 0 ? half * half : half * half * x;
}
```
> Fast power halves the exponent each call: x^10 = (x^5)², x^5 = (x^2)² × x. That's O(log n) instead of O(n).
---
### ❓ 3. Flatten Nested Array ⭐
```js
// Flatten without using .flat() (a frontend favourite).
flatten([1, [2, [3, [4]], 5]]); // → [1, 2, 3, 4, 5]
```
```js
function flatten(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) result.push(...flatten(item));
    else result.push(item);
  }
  return result;
}
```
> Recurse into every nested array and collect plain values. Time O(total elements).
---
### ❓ 4. Deep Clone an Object ⭐
```js
// Deep copy nested objects and arrays (a frontend favourite).
const original = { a: 1, b: { c: [1, 2] } };
const copy = deepClone(original);
copy.b.c === original.b.c; // → false
copy.b.c; // → [1, 2]
```
```js
function deepClone(value) {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(deepClone);
  const copy = {};
  for (const key of Object.keys(value)) copy[key] = deepClone(value[key]);
  return copy;
}
```
> Primitives are returned as-is; arrays and objects are rebuilt with cloned children. The modern built-in is structuredClone(obj), which also handles Dates, Maps and circular references.
---
### 🔹 Backtracking ⭐
> Backtracking builds a solution step by step. At each step it makes a choice, recurses, and then undoes (backtracks) the choice so other options can be explored. Used for all combinations, permutations, subsets and puzzles.
```js
// Backtracking template
function backtrack(path, choices) {
  if (isComplete(path)) { result.push([...path]); return; }
  for (const choice of choices) {
    path.push(choice);         // choose
    backtrack(path, choices);  // explore
    path.pop();                // un-choose
  }
}
```
---
### ❓ 5. Subsets ⭐
```js
subsets([1, 2, 3]); // → [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
```
```js
function subsets(nums) {
  const result = [];
  function backtrack(start, path) {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1, path);
      path.pop();
    }
  }
  backtrack(0, []);
  return result;
}
```
> Every path is a valid subset, so record it, then try adding each later element. There are 2ⁿ subsets. Time O(n × 2ⁿ).
---
### ❓ 6. Permutations ⭐
```js
permute([1, 2, 3]).length; // → 6
```
```js
function permute(nums) {
  const result = [];
  const used = Array(nums.length).fill(false);
  function backtrack(path) {
    if (path.length === nums.length) { result.push([...path]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true; path.push(nums[i]);
      backtrack(path);
      used[i] = false; path.pop();
    }
  }
  backtrack([]);
  return result;
}
```
> At each position try every unused number, tracked with a boolean array. Time O(n × n!).
---
### ❓ 7. Combination Sum
```js
// Find all unique combinations that add up to target. A number can be reused.
combinationSum([2, 3, 6, 7], 7); // → [[2, 2, 3], [7]]
```
```js
function combinationSum(candidates, target) {
  const result = [];
  function backtrack(start, path, remaining) {
    if (remaining === 0) { result.push([...path]); return; }
    if (remaining < 0) return;
    for (let i = start; i < candidates.length; i++) {
      path.push(candidates[i]);
      backtrack(i, path, remaining - candidates[i]); // i, not i + 1: reuse allowed
      path.pop();
    }
  }
  backtrack(0, [], target);
  return result;
}
```
> Starting the loop from start (not 0) avoids the same combination in a different order; passing i again allows reuse.
---
### ❓ 8. Generate Parentheses
```js
// Generate all valid combinations of n pairs of parentheses.
generateParenthesis(3); // → ["((()))", "(()())", "(())()", "()(())", "()()()"]
```
```js
function generateParenthesis(n) {
  const result = [];
  function backtrack(str, open, close) {
    if (str.length === 2 * n) { result.push(str); return; }
    if (open < n) backtrack(str + "(", open + 1, close);
    if (close < open) backtrack(str + ")", open, close + 1);
  }
  backtrack("", 0, 0);
  return result;
}
```
> Add "(" while open < n; add ")" only while close < open, so every string stays valid.
---
### 🎯 Interview Questions
- What is a base case? What happens without one? → The condition that stops recursion. Without it the function calls itself forever until "Maximum call stack size exceeded".
- What is stack overflow in recursion? → Each call adds a frame to the call stack; too many nested calls exceed its limit and throw a RangeError.
- Recursion vs iteration: pros and cons? → Recursion is shorter and natural for trees and backtracking but uses stack memory and can overflow; iteration uses constant stack and is often faster.
- What is backtracking? Give an example. → Trying a choice, exploring, then undoing it to try the next. Examples: subsets, permutations, N-Queens, Sudoku.
### ✍️ Practice Task
- Solve: Letter Combinations of a Phone Number, Word Search, Palindrome Partitioning.
