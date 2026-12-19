## DSA Patterns Cheat Sheet ⭐
Most interview problems are variations of a few patterns. Read the problem, spot the clue, pick the pattern. Revise this page before every coding round.
---
### 🔹 How to Solve Any Problem in an Interview
1. Understand → repeat the problem, ask about input size, duplicates, negatives, empty input
1. Examples → walk through 1–2 examples and edge cases by hand
1. Brute force → say the simple solution and its complexity first
1. Optimize → find the pattern below to improve time
1. Code → clean names, small helper functions
1. Test → dry-run your code with an example and edge cases
1. Complexity → state final time and space
---
### 📋 Pattern Finder
| If the problem says... | Try this pattern |
| Find pair / duplicates / count frequency | Hash Map / Set |
| Sorted array, pair with target, reverse, palindrome | Two Pointers |
| Subarray / substring with max, min, longest, at most K | Sliding Window |
| Sorted array, find position, "minimum possible" answer | Binary Search |
| Matching brackets, next greater element, undo | Stack |
| Level-by-level, shortest path in grid/graph | BFS (Queue) |
| All combinations / permutations / subsets | Backtracking (Recursion) |
| Tree problems (depth, sum, path) | DFS Recursion |
| Count ways / min cost / max profit with choices | Dynamic Programming |
| Top K / Kth largest | Heap or Sort |
| Linked list cycle / middle | Fast & Slow Pointers |
| Range sum queries | Prefix Sum |
| Connected regions in a grid, dependencies | DFS / BFS / Topological Sort |
---
### 📋 Big O Quick Reference
| Complexity | Name | Example |
| O(1) | Constant | Array index, Map get |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | One loop |
| O(n log n) | Linearithmic | Sorting |
| O(n²) | Quadratic | Nested loops |
| O(2ⁿ) | Exponential | All subsets |
---
### 🔹 Input Size → Expected Complexity
- n ≤ 20 → O(2ⁿ) backtracking is OK
- n ≤ 10³ → O(n²) is OK
- n ≤ 10⁵ – 10⁶ → need O(n) or O(n log n)
---
### 🔹 JavaScript Tips for DSA
```js
const map = new Map(); map.set(k, (map.get(k) || 0) + 1);
const set = new Set(arr);
arr.sort((a, b) => a - b);        // numeric sort (default sort is string!)
const grid = Array.from({ length: r }, () => Array(c).fill(0));
Math.max(...arr);                 // careful: stack limit for huge arrays
const mid = Math.floor((lo + hi) / 2);
str.split("").reverse().join("");
stack.push(x); stack.pop(); stack[stack.length - 1];
queue.push(x); queue.shift();     // shift is O(n); use an index pointer for big queues
```
---
### 🔹 Top 25 Must-Practice Problems
1. Two Sum
1. Best Time to Buy and Sell Stock
1. Contains Duplicate
1. Valid Anagram
1. Valid Palindrome
1. Valid Parentheses
1. Reverse a Linked List
1. Merge Two Sorted Lists
1. Maximum Subarray (Kadane)
1. Move Zeroes
1. Product of Array Except Self
1. Longest Substring Without Repeating Characters
1. Group Anagrams
1. Top K Frequent Elements
1. Binary Search
1. Search in Rotated Sorted Array
1. Climbing Stairs
1. House Robber
1. Maximum Depth of Binary Tree
1. Invert Binary Tree
1. Linked List Cycle
1. 3Sum
1. Container With Most Water
1. Subsets
1. Number of Islands
---
### ✍️ Practice Plan
- Solve 2 problems per day: one easy, one medium
- Re-solve old problems after 1 week without looking
- Practice on LeetCode / GeeksforGeeks; time yourself (20–30 min per medium)
- Explain your approach out loud while coding
