## Two Pointers
Two pointers use two indexes moving through the data to avoid nested loops. Very common for sorted arrays, palindromes and in-place array changes.
---
### 🔹 Two Pointers ⭐
> The two pointers technique uses two indexes that move toward each other (opposite ends) or in the same direction (slow/fast) to process an array in one pass, often reducing O(n²) to O(n).
- Opposite ends → sorted pair sum, palindrome, reverse, container with most water
- Same direction (read/write) → remove duplicates, move zeroes, in-place filtering
---
### ❓ 1. Valid Palindrome ⭐
```js
// Palindrome check using only letters and digits, ignoring case.
isPalindrome("A man, a plan, a canal: Panama"); // → true
```
```js
function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0, right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++; right--;
  }
  return true;
}
```
> Compare from both ends toward the middle. Time O(n), Space O(n) for the cleaned string (skip non-alphanumerics in place for O(1)).
---
### ❓ 2. Two Sum II (Sorted Array)
```js
// The array is sorted. Return indices of two numbers that add up to target.
twoSumSorted([2, 7, 11, 15], 9); // → [0, 1]
```
```js
function twoSumSorted(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [];
}
```
> If the sum is too small move left up; if too big move right down. Time O(n), Space O(1).
---
### ❓ 3. Move Zeroes ⭐
```js
// Move all 0s to the end in place, keeping the order of the other numbers.
moveZeroes([0, 1, 0, 3, 12]); // → [1, 3, 12, 0, 0]
```
```js
function moveZeroes(nums) {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write++;
    }
  }
  return nums;
}
```
> write marks where the next non-zero goes; swap as you read. Time O(n), Space O(1).
---
### ❓ 4. Remove Duplicates from Sorted Array
```js
// Remove duplicates in place and return the count of unique elements.
removeDuplicates([1, 1, 2, 2, 3]); // → 3
```
```js
function removeDuplicates(nums) {
  if (!nums.length) return 0;
  let write = 1;
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[write - 1]) nums[write++] = nums[read];
  }
  return write;
}
```
> Because the array is sorted, duplicates are neighbours. The first 3 items become [1, 2, 3]. Time O(n), Space O(1).
---
### ❓ 5. Container With Most Water ⭐
```js
// height[i] is a vertical line. Pick two lines that hold the most water.
maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]); // → 49
```
```js
function maxArea(height) {
  let left = 0, right = height.length - 1, best = 0;
  while (left < right) {
    const area = (right - left) * Math.min(height[left], height[right]);
    best = Math.max(best, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}
```
> Area = width × shorter height. Always move the shorter line: moving the taller one can only shrink the width without raising the limit. Time O(n).
---
### ❓ 6. 3Sum ⭐
```js
// Find all unique triplets that sum to 0.
threeSum([-1, 0, 1, 2, -1, -4]); // → [[-1, -1, 2], [-1, 0, 1]]
```
```js
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let left = i + 1, right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++; right--;
      } else if (sum < 0) left++;
      else right--;
    }
  }
  return result;
}
```
> Sort, fix one number, then run Two Sum II on the rest. Skipping equal neighbours keeps triplets unique. Time O(n²).
---
### ❓ 7. Merge Sorted Array (In-place)
```js
// nums1 has extra space at the end. Merge sorted nums2 into nums1.
mergeSorted([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3); // → [1, 2, 2, 3, 5, 6]
```
```js
function mergeSorted(nums1, m, nums2, n) {
  let i = m - 1, j = n - 1, k = m + n - 1;
  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) nums1[k--] = nums1[i--];
    else nums1[k--] = nums2[j--];
  }
  return nums1;
}
```
> Fill from the back so you never overwrite values you haven't read yet. Time O(m + n), Space O(1).
---
### 🎯 Interview Questions
- When does two pointers work? → Usually on sorted data (pair sums), symmetric checks (palindromes), or in-place changes with read/write pointers.
- Why move the shorter line in Container With Most Water? → The area is limited by the shorter line; moving the taller one reduces width and can't increase the height limit, so it can never be better.
- How do you avoid duplicate triplets in 3Sum? → Sort first, skip a fixed number equal to the previous one, and after a match move both pointers past equal values.
### ✍️ Practice Task
- Solve: Reverse String, Squares of a Sorted Array, Sort Colors, Trapping Rain Water (hard).
