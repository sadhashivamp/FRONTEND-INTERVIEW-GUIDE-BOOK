## Dynamic Programming (Basics)
Dynamic Programming (DP) solves a big problem by breaking it into smaller overlapping subproblems and saving their answers so each is solved only once.
---
### 🔹 Dynamic Programming ⭐
> Dynamic Programming is a technique for problems with overlapping subproblems and optimal substructure. We store results of subproblems (memoization top-down, or tabulation bottom-up) so we never compute the same thing twice, often turning exponential time into linear time.
- Clue words: count the number of ways, minimum cost, maximum profit, "can you reach"
- Steps: 1) define what dp[i] means 2) find the recurrence 3) base cases 4) order of filling 5) where the answer is
---
### 🔹 Memoization vs Tabulation
> Memoization is top-down recursion with a cache. Tabulation is bottom-up: fill a table from the smallest subproblem upward with loops.
---
### ❓ 1. Fibonacci Number
```js
// F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2). Make it O(n).
fib(10); // → 55
fibIter(50); // → 12586269025
```
```js
// ❌ Plain recursion is O(2^n): it recomputes the same values.

// ✅ Memoization: O(n) time, O(n) space
function fib(n, memo = {}) {
  if (n <= 1) return n;
  if (memo[n] !== undefined) return memo[n];
  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
  return memo[n];
}

// ✅ Bottom-up with two variables: O(n) time, O(1) space
function fibIter(n) {
  if (n <= 1) return n;
  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr];
  return curr;
}
```
> Caching each F(k) once removes the exponential repeated work.
---
### ❓ 2. Climbing Stairs ⭐
```js
// You can climb 1 or 2 steps at a time. How many distinct ways to reach step n?
climbStairs(4); // → 5
```
```js
function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) [a, b] = [b, a + b];
  return b;
}
```
> To reach step i you come from i - 1 or i - 2, so ways(i) = ways(i - 1) + ways(i - 2), the Fibonacci pattern. Time O(n), Space O(1).
---
### ❓ 3. House Robber ⭐
```js
// You can't rob two adjacent houses. Find the maximum money.
rob([2, 7, 9, 3, 1]); // → 12
```
```js
function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const money of nums) {
    const curr = Math.max(prev1, prev2 + money);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
```
> At each house: skip it (best so far) or rob it (best up to i - 2 + money). dp[i] = max(dp[i - 1], dp[i - 2] + nums[i]). 2 + 9 + 1 = 12. Time O(n), Space O(1).
---
### ❓ 4. Maximum Subarray (Kadane's Algorithm) ⭐
```js
// Find the contiguous subarray with the largest sum.
maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]); // → 6
```
```js
function maxSubArray(nums) {
  let current = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}
```
> At each index either extend the previous subarray or start fresh, whichever is bigger. The best subarray is [4, -1, 2, 1]. Time O(n), Space O(1).
---
### ❓ 5. Coin Change (Minimum Coins)
```js
// Fewest coins to make the amount, or -1 if impossible.
coinChange([1, 2, 5], 11); // → 3
coinChange([2], 3); // → -1
```
```js
function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a) dp[a] = Math.min(dp[a], dp[a - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
```
> dp[a] = minimum coins for amount a; try every coin as the last one. 11 = 5 + 5 + 1. Greedy (largest coin first) fails for some coin sets, which is why DP is needed. Time O(amount × coins).
---
### ❓ 6. Longest Increasing Subsequence (Length)
```js
lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]); // → 4
```
```js
function lengthOfLIS(nums) {
  const dp = Array(nums.length).fill(1);
  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
    }
  }
  return Math.max(...dp);
}
```
> dp[i] = length of the longest increasing subsequence ending at i. One answer is [2, 3, 7, 101]. Time O(n²); a binary-search version is O(n log n).
---
### 🎯 Interview Questions
- What is dynamic programming? When can you use it? → Solving problems by combining saved answers to smaller subproblems. Use it when subproblems overlap and the best answer is built from best sub-answers (optimal substructure).
- Memoization vs tabulation? → Memoization is top-down recursion with a cache (easy to write); tabulation fills a table bottom-up with loops (no recursion depth issues, easier to optimize space).
- Why is plain recursive Fibonacci slow? → fib(n) calls fib(n-1) and fib(n-2), which repeat the same calls again and again, giving about 2ⁿ calls.
- Explain Kadane's algorithm. → Keep the best sum of a subarray ending here: either the current number alone or the previous best plus it. Track the overall maximum. O(n).
### ✍️ Practice Task
- Solve: Min Cost Climbing Stairs, Unique Paths, Jump Game, Word Break.
