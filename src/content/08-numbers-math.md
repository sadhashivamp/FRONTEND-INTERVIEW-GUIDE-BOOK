## Numbers & Math
In JavaScript, all normal numbers (integers and decimals) use one type called number, stored as 64-bit floating point. The Math object gives ready-made functions for calculations.
---
### 🔹 Number Type
> The number type stores both integers and decimal values. It also has special values: Infinity, -Infinity and NaN.
```js
10 / 0; // Infinity
0.1 + 0.2; // 0.30000000000000004 ⚠️ floating point issue
Number.MAX_SAFE_INTEGER; // 9007199254740991
```
---
### 🔹 parseInt() & parseFloat()
> parseInt() reads a string from the start and returns an integer until it hits a non-number character. parseFloat() does the same but keeps the decimal part.
```js
parseInt("42.7px"); // 42
parseFloat("42.7px"); // 42.7
parseInt("px42"); // NaN
parseInt("101", 2); // 5 → second argument is the base (radix)
```
---
### 🔹 Number()
> Number() converts the whole value to a number. If any part is not a valid number, it returns NaN.
```js
Number("42"); // 42
Number("42px"); // NaN
Number(""); // 0
Number(null); // 0
Number(undefined); // NaN
```
---
### 🔹 toFixed()
> toFixed(n) formats a number to n decimal places and returns a string.
```js
(3.14159).toFixed(2); // "3.14"
(0.1 + 0.2).toFixed(2); // "0.30"
```
---
### 🔹 isNaN() vs Number.isNaN() ⭐
> The global isNaN() first converts the value to a number and then checks, so it can give wrong results. Number.isNaN() checks only if the value is really NaN, without conversion.
```js
isNaN("hello"); // true ⚠️ converts "hello" → NaN
Number.isNaN("hello"); // false ✅ it is a string, not NaN
Number.isInteger(5.0); // true
```
---
### 🔹 Math Object
> Math is a built-in object with properties and methods for mathematical work.
```js
Math.round(4.5); // 5
Math.floor(4.9); // 4 → round down
Math.ceil(4.1); // 5 → round up
Math.trunc(-4.7); // -4 → remove decimal
Math.abs(-7); // 7
Math.max(1, 9, 3); // 9
Math.min(...[4, 2, 8]); // 2
Math.pow(2, 3); // 8
Math.sqrt(16); // 4
Math.random(); // 0 to < 1
```
---
### 🔹 Random Number in a Range
> To get a random integer between min and max (both included), multiply Math.random() by the range size and use Math.floor().
```js
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
randomInt(1, 6); // dice roll
```
---
### 🎯 Interview Questions
- Why is 0.1 + 0.2 not equal to 0.3? How do you fix it?
- Difference between parseInt() and Number()?
- Difference between isNaN() and Number.isNaN()?
- Difference between Math.floor, Math.ceil, Math.round and Math.trunc?
- How do you find the max value in an array? → Math.max(...arr)
### ✍️ Practice Task
- Write randomInt(min, max) and test it 10 times.
- Format a price 1234.5 as "1234.50".
