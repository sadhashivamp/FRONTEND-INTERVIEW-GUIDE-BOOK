## Sorting & Binary Search
Sorting puts data in order; binary search uses that order to find things in O(log n). Many medium problems become easy after sorting.
---
### 🔹 Sorting Algorithms Overview
| Algorithm | Best | Average | Worst | Space | Stable |
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge Sort ⭐ | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort ⭐ | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
> A stable sort keeps equal elements in their original relative order. JavaScript's Array.prototype.sort is stable (V8 uses TimSort).
---
### 🔹 JavaScript sort() Gotcha ⭐
```js
[10, 2, 1].sort();                 // [1, 10, 2]  ❌ compares as strings
[10, 2, 1].sort((a, b) => a - b);  // [1, 2, 10]  ✅ ascending
[10, 2, 1].sort((a, b) => b - a);  // [10, 2, 1]  ✅ descending
users.sort((a, b) => a.name.localeCompare(b.name)); // sort objects by a string
```
---
### ❓ 1. Bubble Sort
```js
bubbleSort([5, 1, 4, 2, 8]); // → [1, 2, 4, 5, 8]
```
```js
function bubbleSort(arr) {
  const a = [...arr];
  for (let i = 0; i < a.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return a;
}
```
> Swap adjacent items that are out of order; after each pass the largest remaining value bubbles to the end. Stop early if nothing swapped. Time O(n²).
---
### ❓ 2. Merge Sort ⭐
```js
mergeSort([38, 27, 43, 3, 9, 82, 10]); // → [3, 9, 10, 27, 38, 43, 82]
```
```js
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    result.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}
```
> Divide in half, sort each half recursively, then merge two sorted halves. Using <= keeps it stable. Time O(n log n), Space O(n).
---
### ❓ 3. Quick Sort
```js
quickSort([3, 6, 1, 8, 2, 9, 2]); // → [1, 2, 2, 3, 6, 8, 9]
```
```js
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[arr.length - 1];
  const left = [], right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    (arr[i] < pivot ? left : right).push(arr[i]);
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}
```
> Pick a pivot, put smaller values left and the rest right, then sort both sides. Average O(n log n); worst O(n²) when the pivot is always the smallest or largest (e.g. already sorted input).
---
### 🔹 Binary Search ⭐
> Binary search finds a target in a sorted array by checking the middle element and discarding half of the search space each step. Time O(log n).
---
### ❓ 4. Binary Search
```js
// Return the index of target in a sorted array, or -1.
binarySearch([1, 3, 5, 7, 9], 7); // → 3
```
```js
function binarySearch(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
```
> Compare with the middle and keep the half that can contain the target. Time O(log n), Space O(1).
---
### ❓ 5. Search Insert Position
```js
// Return the index of target, or where it would be inserted to keep the array sorted.
searchInsert([1, 3, 5, 6], 2); // → 1
```
```js
function searchInsert(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return lo;
}
```
> A normal binary search; when the loop ends without a match, lo is the insert position.
---
### ❓ 6. Search in Rotated Sorted Array ⭐
```js
// A sorted array was rotated. Find target in O(log n).
searchRotated([4, 5, 6, 7, 0, 1, 2], 0); // → 4
```
```js
function searchRotated(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) { // left half sorted
      if (target >= nums[lo] && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {                     // right half sorted
      if (target > nums[mid] && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}
```
> At every mid one half is sorted. If the target lies inside that sorted half, search there; otherwise search the other half. Time O(log n).
---
### ❓ 7. Merge Intervals ⭐
```js
mergeIntervals([[1, 3], [2, 6], [8, 10]]); // → [[1, 6], [8, 10]]
```
```js
function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const result = [intervals[0]];
  for (const [start, end] of intervals.slice(1)) {
    const last = result[result.length - 1];
    if (start <= last[1]) last[1] = Math.max(last[1], end);
    else result.push([start, end]);
  }
  return result;
}
```
> Sort by start. If an interval starts before the last merged one ends, extend it; otherwise start a new one. Time O(n log n).
---
### 🎯 Interview Questions
- Why does [10, 2, 1].sort() give a wrong result? → Without a compare function, sort converts values to strings and compares them as text, so "10" comes before "2".
- Merge sort vs quick sort? → Merge sort is always O(n log n) and stable but needs O(n) extra space; quick sort is usually faster in place but can degrade to O(n²) and isn't stable.
- What is a stable sort? → One that keeps equal elements in their original order, useful when sorting by multiple keys.
- What condition does binary search need? → The data must be sorted (or have a monotonic yes/no condition to search on).
### ✍️ Practice Task
- Solve: First Bad Version, Find Minimum in Rotated Sorted Array, Sqrt(x), Sort Colors.
