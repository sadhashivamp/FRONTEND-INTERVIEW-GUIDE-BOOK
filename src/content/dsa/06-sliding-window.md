## Sliding Window
Sliding window turns many O(n²) subarray and substring problems into O(n). Instead of recomputing each window, add the new element and remove the old one.
---
### 🔹 Sliding Window ⭐
> Sliding window keeps a range [left, right] over an array or string and moves it forward, updating the result incrementally. A fixed window has constant size k; a variable window grows with right and shrinks with left when a condition breaks.
- Clue words: subarray, substring, contiguous, longest, shortest, at most K, size k
```js
// Variable window template
let left = 0;
for (let right = 0; right < arr.length; right++) {
  // 1. add arr[right] to the window
  while (windowIsInvalid()) {
    // 2. remove arr[left] from the window
    left++;
  }
  // 3. update the answer with window size right - left + 1
}
```
---
### ❓ 1. Maximum Sum Subarray of Size K
```js
// Find the maximum sum of any contiguous subarray of size k.
maxSumK([2, 1, 5, 1, 3, 2], 3); // → 9
```
```js
function maxSumK(nums, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += nums[i];
  let best = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    best = Math.max(best, windowSum);
  }
  return best;
}
```
> Fixed window: compute the first sum, then add the new right element and subtract the one leaving on the left. Time O(n), Space O(1).
---
### ❓ 2. Best Time to Buy and Sell Stock ⭐
```js
// prices[i] is the price on day i. Buy once, sell later once; return max profit.
maxProfit([7, 1, 5, 3, 6, 4]); // → 5
```
```js
function maxProfit(prices) {
  let minPrice = Infinity, best = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    best = Math.max(best, price - minPrice);
  }
  return best;
}
```
> Track the lowest price so far; profit today = price - minPrice. Buy at 1, sell at 6. Time O(n), Space O(1).
---
### ❓ 3. Longest Substring Without Repeating Characters ⭐
```js
lengthOfLongestSubstring("abcabcbb"); // → 3
lengthOfLongestSubstring("pwwkew"); // → 3
```
```js
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```
> Expand right; if the character was already seen inside the window, jump left past its last position. Answers are "abc" and "wke". Time O(n).
---
### ❓ 4. Minimum Size Subarray Sum
```js
// Smallest length of a contiguous subarray with sum ≥ target (positive numbers). 0 if none.
minSubArrayLen(7, [2, 3, 1, 2, 4, 3]); // → 2
```
```js
function minSubArrayLen(target, nums) {
  let left = 0, sum = 0, best = Infinity;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left++];
    }
  }
  return best === Infinity ? 0 : best;
}
```
> Grow until the sum reaches the target, then shrink from the left while it stays valid. The answer is [4, 3]. Time O(n).
---
### ❓ 5. Longest Repeating Character Replacement
```js
// You may replace at most k characters. Return the longest substring of one repeating letter.
characterReplacement("AABABBA", 1); // → 4
```
```js
function characterReplacement(s, k) {
  const count = {};
  let left = 0, maxFreq = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    count[s[right]] = (count[s[right]] || 0) + 1;
    maxFreq = Math.max(maxFreq, count[s[right]]);
    while (right - left + 1 - maxFreq > k) {
      count[s[left]]--;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```
> A window is valid if (length - count of its most frequent letter) ≤ k, because those are the letters to replace. Time O(n).
---
### ❓ 6. Permutation in String
```js
// Return true if s2 contains any permutation of s1 as a substring.
checkInclusion("ab", "eidbaooo"); // → true
```
```js
function checkInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const a = Array(26).fill(0), b = Array(26).fill(0);
  const idx = (c) => c.charCodeAt(0) - 97;
  for (let i = 0; i < s1.length; i++) { a[idx(s1[i])]++; b[idx(s2[i])]++; }
  if (a.join() === b.join()) return true;
  for (let i = s1.length; i < s2.length; i++) {
    b[idx(s2[i])]++;
    b[idx(s2[i - s1.length])]--;
    if (a.join() === b.join()) return true;
  }
  return false;
}
```
> Fixed window of length s1; compare letter counts of the window with s1's counts. "ba" matches. Time O(26 × n) = O(n).
---
### 🎯 Interview Questions
- When do you use a fixed vs a variable sliding window? → Fixed when the problem gives a size k; variable when you look for the longest or shortest window meeting a condition.
- Why is sliding window O(n) even with a while loop inside? → left and right each move forward at most n times in total, so the work is about 2n.
- Sliding window vs two pointers: difference? → Sliding window is a two-pointer technique where you care about everything between the pointers (a contiguous range); general two pointers often only look at the two ends.
### ✍️ Practice Task
- Solve: Maximum Average Subarray I, Fruit Into Baskets, Minimum Window Substring (hard), Sliding Window Maximum (hard).
