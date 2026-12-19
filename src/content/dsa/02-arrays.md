## Arrays
Arrays are the base of most DSA questions. Start with simple loops, then learn tricks like prefix sum, in-place swaps and voting. Read each problem, try it yourself, then tap Show answer.
---
### 🔹 Array ⭐
> An array is an ordered collection stored by index. Access by index is O(1); search is O(n); push/pop at end is O(1); shift/unshift/splice in the middle is O(n) because elements move.
| Operation | Time |
| arr[i] | O(1) |
| push / pop | O(1) |
| shift / unshift | O(n) |
| indexOf / includes | O(n) |
| slice / map / filter | O(n) |
| sort | O(n log n) |
---
### ❓ 1. Find Max and Min ⭐
```js
// Find the largest and smallest number without Math.max / Math.min.
findMaxMin([3, 9, 1, 7]); // → { max: 9, min: 1 }
```
```js
function findMaxMin(arr) {
  let max = arr[0], min = arr[0];
  for (const n of arr) {
    if (n > max) max = n;
    if (n < min) min = n;
  }
  return { max, min };
}
```
> One pass, tracking both values. Time O(n), Space O(1).
---
### ❓ 2. Second Largest Element ⭐
```js
// Find the second largest distinct number in one pass.
secondLargest([10, 5, 20, 20, 8]); // → 10
```
```js
function secondLargest(arr) {
  let first = -Infinity, second = -Infinity;
  for (const n of arr) {
    if (n > first) { second = first; first = n; }
    else if (n > second && n !== first) second = n;
  }
  return second === -Infinity ? null : second;
}
```
> When a new maximum appears, the old maximum becomes second. The n !== first check skips duplicates of the largest. Time O(n).
---
### ❓ 3. Reverse an Array In-place
```js
// Reverse the array without creating a new one.
reverseArray([1, 2, 3, 4]); // → [4, 3, 2, 1]
```
```js
function reverseArray(arr) {
  let l = 0, r = arr.length - 1;
  while (l < r) {
    [arr[l], arr[r]] = [arr[r], arr[l]];
    l++; r--;
  }
  return arr;
}
```
> Two pointers swap from both ends toward the middle. Time O(n), Space O(1).
---
### ❓ 4. Remove Duplicates (Unsorted)
```js
// Return the unique values, keeping first-seen order.
unique([1, 2, 2, 3, 1]); // → [1, 2, 3]
```
```js
const unique = (arr) => [...new Set(arr)];

// Without Set (O(n²), because indexOf is a loop):
const unique2 = (arr) => arr.filter((x, i) => arr.indexOf(x) === i);
```
> A Set keeps insertion order and ignores repeats, so this is O(n).
---
### ❓ 5. Missing Number ⭐
```js
// The array has n distinct numbers from 0 to n with one missing. Find it.
missingNumber([3, 0, 1]); // → 2
```
```js
function missingNumber(nums) {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  const actual = nums.reduce((a, b) => a + b, 0);
  return expected - actual;
}
```
> The sum of 0..n is n(n+1)/2; subtract the actual sum to get the missing number. Time O(n), Space O(1).
---
### ❓ 6. Rotate Array by K
```js
// Rotate the array to the right by k steps, in place.
rotate([1, 2, 3, 4, 5, 6, 7], 3); // → [5, 6, 7, 1, 2, 3, 4]
```
```js
function rotate(nums, k) {
  k %= nums.length;
  const rev = (l, r) => {
    while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; }
  };
  rev(0, nums.length - 1);
  rev(0, k - 1);
  rev(k, nums.length - 1);
  return nums;
}
```
> Reverse the whole array, then reverse the first k items, then reverse the rest. Time O(n), Space O(1).
---
### ❓ 7. Chunk an Array ⭐
```js
// Split an array into groups of the given size (a frontend favourite).
chunk([1, 2, 3, 4, 5], 2); // → [[1, 2], [3, 4], [5]]
```
```js
function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
  return result;
}
```
> Step through the array size items at a time; slice handles the shorter last chunk. Time O(n).
---
### 🔹 Prefix Sum
> A prefix sum array stores running totals so the sum of any range [i, j] becomes prefix[j + 1] - prefix[i] in O(1).
```js
const nums = [2, 4, 1, 3];
const prefix = [0];
for (const n of nums) prefix.push(prefix[prefix.length - 1] + n); // [0, 2, 6, 7, 10]
const rangeSum = (i, j) => prefix[j + 1] - prefix[i];
rangeSum(1, 2); // 5 (4 + 1)
```
---
### ❓ 8. Product of Array Except Self ⭐
```js
// Return an array where each element is the product of all the other
// elements, without using division, in O(n).
productExceptSelf([1, 2, 3, 4]); // → [24, 12, 8, 6]
```
```js
function productExceptSelf(nums) {
  const n = nums.length;
  const result = Array(n).fill(1);
  let left = 1;
  for (let i = 0; i < n; i++) { result[i] = left; left *= nums[i]; }
  let right = 1;
  for (let i = n - 1; i >= 0; i--) { result[i] *= right; right *= nums[i]; }
  return result;
}
```
> answer[i] = (product of everything to the left) × (product of everything to the right). Two passes. Time O(n), Space O(1) extra.
---
### ❓ 9. Majority Element
```js
// Find the element that appears more than n/2 times.
majorityElement([2, 2, 1, 1, 1, 2, 2]); // → 2
```
```js
function majorityElement(nums) {
  let candidate = null, count = 0;
  for (const n of nums) {
    if (count === 0) candidate = n;
    count += n === candidate ? 1 : -1;
  }
  return candidate;
}
```
> Boyer-Moore voting: same value +1, different value -1, pick a new candidate when the count hits 0. The majority always survives. Time O(n), Space O(1).
---
### ❓ 10. Spiral Matrix
```js
// Return all elements of a matrix in spiral order.
spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]); // → [1, 2, 3, 6, 9, 8, 7, 4, 5]
```
```js
function spiralOrder(m) {
  const res = [];
  let top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) res.push(m[top][j]);
    top++;
    for (let i = top; i <= bottom; i++) res.push(m[i][right]);
    right--;
    if (top <= bottom) { for (let j = right; j >= left; j--) res.push(m[bottom][j]); bottom--; }
    if (left <= right) { for (let i = bottom; i >= top; i--) res.push(m[i][left]); left++; }
  }
  return res;
}
```
> Keep four boundaries and walk right, down, left, up, shrinking a boundary after each side. Time O(rows × cols).
---
### 🎯 Interview Questions
- Why is shift() O(n) but pop() O(1)? → pop removes the last item with nothing to move; shift removes the first item, so every other element has to move one index down.
- map vs forEach vs reduce: which returns what? → map returns a new array of the same length; forEach returns undefined (side effects only); reduce returns a single accumulated value.
- Does sort() mutate the array? → Yes, it sorts in place and returns the same array. Use toSorted() or [...arr].sort() for a copy. Also pass a compare function for numbers: (a, b) => a - b.
- What is a prefix sum and when do you use it? → An array of running totals that answers any range-sum query in O(1); used for range sums and subarray-sum problems.
### ✍️ Practice Task
- Solve: Maximum Subarray (DP topic), Best Time to Buy and Sell Stock, Plus One, Pascal's Triangle, Set Matrix Zeroes.
