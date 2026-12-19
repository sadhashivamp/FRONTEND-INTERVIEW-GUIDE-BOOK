## Strings
String problems are the most common in frontend interviews. Know the built-in methods well, and remember strings in JS are immutable.
---
### 🔹 Strings in JavaScript ⭐
> A string is an immutable sequence of characters. Every method like replace or toUpperCase returns a new string. Building a big string with += in a loop is fine in modern engines, but an array + join is a common clean alternative.
```js
const s = "Hello World";
s.length;                 // 11
s[0]; s.charAt(0);        // "H"
s.split("");              // array of chars
s.split(" ");             // ["Hello", "World"]
s.toLowerCase();
s.includes("World");      // true
s.indexOf("o");           // 4
s.slice(0, 5);            // "Hello"
s.replace(/o/g, "0");     // "Hell0 W0rld"
s.trim(); s.repeat(2);
s.charCodeAt(0);          // 72
String.fromCharCode(97);  // "a"
```
---
### ❓ 1. Reverse a String ⭐
```js
// Reverse a string, first with built-ins, then without reverse().
reverse2("hello"); // → "olleh"
```
```js
// Built-in
const reverse1 = (s) => s.split("").reverse().join("");

// Manual loop
function reverse2(s) {
  let result = "";
  for (let i = s.length - 1; i >= 0; i--) result += s[i];
  return result;
}
```
> Both are O(n). For strings with emojis use [...s].reverse().join("") so surrogate pairs stay together.
---
### ❓ 2. Check Palindrome ⭐
```js
// Return true if the string reads the same backwards.
isPalindrome("madam"); // → true
```
```js
const isPalindrome = (s) => s === s.split("").reverse().join("");
```
> O(n) time and O(n) space. The two-pointer O(1)-space version is in the Two Pointers topic.
---
### ❓ 3. Count Vowels
```js
// Count the vowels in a string.
countVowels("Interview"); // → 4
```
```js
function countVowels(s) {
  const vowels = new Set("aeiou");
  let count = 0;
  for (const ch of s.toLowerCase()) if (vowels.has(ch)) count++;
  return count;
}
```
> A Set gives O(1) lookups. Time O(n).
---
### ❓ 4. Most Frequent Character ⭐
```js
// Return the character that appears most often.
maxChar("javascript"); // → "a"
```
```js
function maxChar(s) {
  const freq = {};
  let best = "", max = 0;
  for (const ch of s) {
    freq[ch] = (freq[ch] || 0) + 1;
    if (freq[ch] > max) { max = freq[ch]; best = ch; }
  }
  return best;
}
```
> Build a frequency map and track the best character in the same pass. Time O(n).
---
### ❓ 5. Capitalize Each Word
```js
capitalize("hello world from js"); // → "Hello World From Js"
```
```js
const capitalize = (s) =>
  s.split(" ").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
```
> Split into words, uppercase the first letter of each, join back.
---
### ❓ 6. Reverse Words in a Sentence
```js
// Extra spaces should be removed.
reverseWords("  the sky  is blue "); // → "blue is sky the"
```
```js
const reverseWords = (s) => s.trim().split(/\s+/).reverse().join(" ");
```
> trim removes outer spaces and splitting on /\s+/ handles repeated spaces between words.
---
### ❓ 7. Longest Common Prefix ⭐
```js
longestCommonPrefix(["flower", "flow", "flight"]); // → "fl"
```
```js
function longestCommonPrefix(words) {
  if (!words.length) return "";
  let prefix = words[0];
  for (const w of words.slice(1)) {
    while (!w.startsWith(prefix)) prefix = prefix.slice(0, -1);
    if (!prefix) return "";
  }
  return prefix;
}
```
> Start with the first word as the prefix and keep cutting it until every word starts with it. Time O(total characters).
---
### ❓ 8. String Compression
```js
// Compress runs of the same character.
compress("aaabbc"); // → "a3b2c1"
```
```js
function compress(s) {
  let result = "";
  let count = 1;
  for (let i = 1; i <= s.length; i++) {
    if (s[i] === s[i - 1]) count++;
    else { result += s[i - 1] + count; count = 1; }
  }
  return result;
}
```
> Looping to i <= s.length makes the last run flush when s[i] is undefined. Some versions ask to return the original string if the result isn't shorter. Time O(n).
---
### ❓ 9. Longest Palindromic Substring
```js
longestPalindrome("babad"); // → "bab"
```
```js
function longestPalindrome(s) {
  let start = 0, maxLen = 0;
  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
    if (r - l - 1 > maxLen) { maxLen = r - l - 1; start = l + 1; }
  }
  for (let i = 0; i < s.length; i++) {
    expand(i, i);     // odd length
    expand(i, i + 1); // even length
  }
  return s.slice(start, start + maxLen);
}
```
> Every palindrome has a centre. Expand around each centre (one char for odd length, two for even). "aba" is also a correct answer. Time O(n²), Space O(1).
---
### 🎯 Interview Questions
- Why are strings immutable in JS? What does that mean for performance? → Methods always return new strings and never change the original. Engines optimise += well, but repeated slicing in loops creates many copies, so choose O(n) approaches.
- slice vs substring vs substr? → slice(start, end) supports negative indexes; substring(start, end) treats negatives as 0 and swaps arguments if start > end; substr(start, length) is deprecated.
- How to reverse a string that contains emojis? → [...str].reverse().join(""), because spreading splits by code points instead of UTF-16 units.
### ✍️ Practice Task
- Solve: Valid Anagram, Count and Say, Roman to Integer, String to Integer (atoi).
