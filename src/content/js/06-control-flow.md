## Control Flow & Loops
Control flow decides which code runs and in what order. Conditions (if, switch) choose a path, and loops repeat code many times.
---
### 🔹 if / else if / else
> The if statement runs a block of code only when a condition is true. else if checks another condition, and else runs when no condition is true.
```js
const marks = 75;
if (marks >= 90) {
  console.log("A");
} else if (marks >= 60) {
  console.log("B");
} else {
  console.log("C");
}
```
---
### 🔹 switch
> The switch statement compares one value against many cases using strict equality (===) and runs the matching case. break stops it from falling into the next case.
```js
const day = "MON";
switch (day) {
  case "SAT":
  case "SUN":
    console.log("Weekend");
    break;
  default:
    console.log("Weekday");
}
```
---
### 🔹 for Loop
> The for loop repeats code a fixed number of times using an initializer, a condition and an update step.
```js
for (let i = 0; i < 3; i++) {
  console.log(i); // 0 1 2
}
```
---
### 🔹 while Loop
> The while loop keeps running as long as the condition is true. The condition is checked before each run.
```js
let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}
```
---
### 🔹 do...while Loop
> The do...while loop runs the code at least once, and then keeps running while the condition is true.
```js
let x = 10;
do {
  console.log(x); // runs once even though x > 5
} while (x < 5);
```
---
### 🔹 for...in vs for...of 🆕 ⭐
> for...in loops over the keys (property names) of an object. for...of loops over the values of an iterable like arrays, strings, Maps and Sets.
```js
const user = { name: "A", age: 25 };
for (const key in user) console.log(key); // name, age

const nums = [10, 20];
for (const value of nums) console.log(value); // 10, 20
// for...of does NOT work on plain objects
```
---
### 🔹 break & continue
> break stops the loop completely. continue skips the current iteration and moves to the next one.
```js
for (let i = 1; i <= 5; i++) {
  if (i === 2) continue; // skip 2
  if (i === 4) break; // stop at 4
  console.log(i); // 1 3
}
```
---
### 🎯 Interview Questions
- What is the difference between for...in and for...of?
- What is the difference between while and do...while?
- What happens if we forget break in a switch case?
- Does switch use == or ===?
- Why is forEach not breakable with break?
### ✍️ Practice Task
- Print numbers 1–20 and skip multiples of 3 using continue.
- Write FizzBuzz using a for loop.
- Loop over an object with for...in and print key: value.
