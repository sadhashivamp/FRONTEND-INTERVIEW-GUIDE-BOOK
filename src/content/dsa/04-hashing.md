## Hashing (Map & Set)
Hashing is the number one trick to turn O(n²) into O(n). Store what you have seen in a Map or Set so lookups become O(1).
---
### 🔹 Hash Map ⭐
> A hash map stores key-value pairs and gives average O(1) insert, lookup and delete by hashing the key. In JavaScript use Map (any key type, keeps insertion order) or a plain object (string keys).
```js
const map = new Map();
map.set("a", 1);
map.get("a");   // 1
map.has("b");   // false
map.set("a", (map.get("a") || 0) + 1); // frequency count
for (const [key, val] of map) console.log(key, val);
```
---
### 🔹 Hash Set
> A set stores unique values with O(1) add/has/delete. Great for "have I seen this before?" and removing duplicates.
```js
const set = new Set([1, 2, 2, 3]); // {1, 2, 3}
set.has(2);                        // true
const unique = [...new Set(arr)];  // remove duplicates
```
---
### ❓ 1. Two Sum ⭐
```js
// Return the indices of the two numbers that add up to target. (Most asked!)
twoSum([2, 7, 11, 15], 9); // → [0, 1]
```
```js
function twoSum(nums, target) {
  const seen = new Map(); // value → index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
```
> For each number the partner is target - num; check if we already saw it. Time O(n), Space O(n). Brute force with two loops is O(n²).
---
### ❓ 2. Contains Duplicate ⭐
```js
// Return true if any value appears at least twice.
containsDuplicate([1, 2, 3, 1]); // → true
```
```js
const containsDuplicate = (nums) => new Set(nums).size !== nums.length;
```
> A Set drops repeats, so a smaller size means duplicates. Time O(n), Space O(n).
---
### ❓ 3. Valid Anagram ⭐
```js
// Check if t is an anagram of s (same letters, same counts).
isAnagram("listen", "silent"); // → true
```
```js
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = {};
  for (const ch of s) count[ch] = (count[ch] || 0) + 1;
  for (const ch of t) {
    if (!count[ch]) return false;
    count[ch]--;
  }
  return true;
}
```
> Count letters of s, then use them up with t. Time O(n), Space O(1) for 26 letters. Sorting both strings also works but is O(n log n).
---
### ❓ 4. First Non-Repeating Character
```js
// Return the index of the first character that appears only once; -1 if none.
firstUniqChar("leetcode"); // → 0
```
```js
function firstUniqChar(s) {
  const freq = new Map();
  for (const ch of s) freq.set(ch, (freq.get(ch) || 0) + 1);
  for (let i = 0; i < s.length; i++) {
    if (freq.get(s[i]) === 1) return i;
  }
  return -1;
}
```
> Two passes: count, then find the first count of 1. Time O(n).
---
### ❓ 5. Intersection of Two Arrays
```js
// Return the unique elements present in both arrays.
intersection([1, 2, 2, 1], [2, 2]); // → [2]
```
```js
function intersection(a, b) {
  const setA = new Set(a);
  return [...new Set(b.filter((x) => setA.has(x)))];
}
```
> A Set of a makes each check O(1); the outer Set removes repeats. Time O(a + b).
---
### ❓ 6. Group Anagrams ⭐
```js
groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]); // → [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
```
```js
function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = word.split("").sort().join("");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}
```
> Anagrams share the same sorted string, so use it as the Map key. Time O(n × k log k), k = word length.
---
### ❓ 7. Top K Frequent Elements ⭐
```js
// Return the k most frequent numbers.
topKFrequent([1, 1, 1, 2, 2, 3], 2); // → [1, 2]
```
```js
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq) buckets[count].push(num);
  const result = [];
  for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
    result.push(...buckets[i]);
  }
  return result.slice(0, k);
}
```
> Count, then bucket numbers by frequency (index = count) and read from the highest bucket. Time O(n), better than sorting.
---
### ❓ 8. Longest Consecutive Sequence
```js
// Length of the longest run of consecutive numbers, unsorted input, in O(n).
longestConsecutive([100, 4, 200, 1, 3, 2]); // → 4
```
```js
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const n of set) {
    if (set.has(n - 1)) continue; // not the start of a run
    let length = 1;
    while (set.has(n + length)) length++;
    best = Math.max(best, length);
  }
  return best;
}
```
> Only start counting from numbers with no smaller neighbour, so each number is visited about twice. The run here is 1, 2, 3, 4. Time O(n).
---
### ❓ 9. Subarray Sum Equals K
```js
// Count subarrays whose sum equals k (numbers can be negative).
subarraySum([1, 1, 1], 2); // → 2
```
```js
function subarraySum(nums, k) {
  const count = new Map([[0, 1]]);
  let sum = 0, result = 0;
  for (const n of nums) {
    sum += n;
    result += count.get(sum - k) || 0;
    count.set(sum, (count.get(sum) || 0) + 1);
  }
  return result;
}
```
> Prefix sum + Map: if sum - k appeared before, each of those earlier prefixes starts a subarray summing to k. Time O(n).
---
### 🎯 Interview Questions
- Map vs Object in JavaScript? → Map accepts any key type, keeps insertion order, has size and is faster for frequent adds/deletes; objects have string/symbol keys and prototype keys to watch out for.
- Set vs Array for lookups? → set.has is O(1) on average; array.includes is O(n).
- Why is hash lookup O(1) on average but O(n) worst case? → Collisions: if many keys hash to the same bucket, a lookup has to scan them all.
- WeakMap vs Map? → WeakMap keys must be objects and are held weakly (garbage-collected when nothing else references them); it isn't iterable and has no size.
### ✍️ Practice Task
- Solve: Ransom Note, Isomorphic Strings, Happy Number, Valid Sudoku.
