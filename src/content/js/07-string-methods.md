## String Methods
String methods are built-in functions used to manipulate, search, and modify strings.
---
### 🔹 length
> length returns the number of characters in a string.
```js
const str = "JavaScript";
console.log(str.length); // 10
```
---
### 🔹 charAt()
> charAt() returns the character at a specified index.
```js
const str = "JavaScript";
console.log(str.charAt(4)); // S
```
---
### 🔹 at()
> at() returns the character at a specified index and also supports negative indexing.
```js
const str = "JavaScript";
console.log(str.at(-1)); // t
```
---
### 🔹 indexOf()
> indexOf() returns the index of the first occurrence of a substring.
```js
const str = "Frontend Developer";
console.log(str.indexOf("Developer")); // 9
```
---
### 🔹 lastIndexOf()
> lastIndexOf() returns the index of the last occurrence of a substring.
```js
const str = "Java JavaScript";
console.log(str.lastIndexOf("Java")); // 5
```
---
### 🔹 includes()
> includes() checks whether a string contains a specified substring.
```js
const str = "React Developer";
console.log(str.includes("React")); // true
```
---
### 🔹 startsWith()
> startsWith() checks whether a string starts with a specified value.
```js
const str = "JavaScript";
console.log(str.startsWith("Java")); // true
```
---
### 🔹 endsWith()
> endsWith() checks whether a string ends with a specified value.
```js
const str = "JavaScript";
console.log(str.endsWith("Script")); // true
```
---
### 🔹 slice()
> slice() extracts part of a string and returns a new string.
```js
const str = "JavaScript";
console.log(str.slice(0, 4)); // Java
```
---
### 🔹 substring()
> substring() returns characters between two indexes.
```js
const str = "JavaScript";
console.log(str.substring(4, 10)); // Script
```
---
### 🔹 replace()
> replace() replaces the first occurrence of a specified value.
```js
const str = "Hello World";
console.log(str.replace("World", "React")); // Hello React
```
---
### 🔹 replaceAll()
> replaceAll() replaces all occurrences of a specified value.
```js
const str = "JS JS JS";
console.log(str.replaceAll("JS", "JavaScript"));
// JavaScript JavaScript JavaScript
```
---
### 🔹 split()
> split() converts a string into an array.
```js
const str = "HTML,CSS,JavaScript";
console.log(str.split(",")); // ["HTML", "CSS", "JavaScript"]
```
---
### 🔹 trim()
> trim() removes whitespace from both ends of a string.
```js
const str = "  React JS  ";
console.log(str.trim()); // "React JS"
```
---
### 🔹 toUpperCase()
> toUpperCase() converts all characters to uppercase.
```js
const str = "react";
console.log(str.toUpperCase()); // REACT
```
---
### 🔹 toLowerCase()
> toLowerCase() converts all characters to lowercase.
```js
const str = "REACT";
console.log(str.toLowerCase()); // react
```
---
### 🔹 concat()
> concat() joins two or more strings.
```js
const first = "Hello";
const second = "World";
console.log(first.concat(" ", second)); // Hello World
```
---
### 🔹 repeat()
> repeat() repeats a string a specified number of times.
```js
const str = "JS ";
console.log(str.repeat(3)); // JS JS JS
```
---
### ⚖️ slice() vs substring()
| slice() | substring() |
| Supports negative indexes | Doesn't support negative indexes |
| Returns part of a string | Returns part of a string |
---
### ⚖️ replace() vs replaceAll()
| replace() | replaceAll() |
| Replaces first occurrence | Replaces all occurrences |
---
### ⚖️ indexOf() vs includes()
| indexOf() | includes() |
| Returns index | Returns true/false |
---
### ⭐ Quick Revision
- length → Number of characters.
- charAt() → Character by index.
- at() → Supports negative indexes.
- indexOf() → First index.
- lastIndexOf() → Last index.
- includes() → Check existence.
- startsWith() → Starts with value.
- endsWith() → Ends with value.
- slice() → Extract string (supports negative index).
- substring() → Extract string.
- replace() → Replace first occurrence.
- replaceAll() → Replace all occurrences.
- split() → String to array.
- trim() → Remove spaces.
- toUpperCase() / toLowerCase() → Change case.
- concat() → Join strings.
- repeat() → Repeat string.
---
### 🎯 Interview Questions
- What is the difference between slice() and substring()? → slice() supports negative indexes, whereas substring() does not.
- What is the difference between replace() and replaceAll()? → replace() replaces only the first occurrence, while replaceAll() replaces every occurrence.
- What does split() return? → An array, based on a separator.
- Which method removes spaces? → trim() removes whitespace from both ends of a string.
- How do you check whether a string contains a word? → Use includes().
