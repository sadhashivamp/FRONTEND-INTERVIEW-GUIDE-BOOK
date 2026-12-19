## Functions
A function is a reusable block of code that performs a specific task. We define it once and call it whenever we need it, optionally passing inputs and getting an output.
---
### 🔹 Function Declaration
> A function declaration defines a named function using the function keyword. It is fully hoisted, so it can be called before it is written in the code.
```js
sayHi(); // ✅ works (hoisted)
function sayHi() {
  console.log("Hi");
}
```
---
### 🔹 Function Expression
> A function expression is a function stored in a variable. It is not hoisted like a declaration, so it cannot be called before the line where it is defined.
```js
const add = function (a, b) {
  return a + b;
};
```
---
### 🔹 Arrow Function 🆕 ⭐
> An arrow function is a shorter way to write a function using =>. It does not have its own this, arguments or prototype, and it cannot be used as a constructor with new.
```js
const square = (n) => n * n; // implicit return
const greet = () => {
  return "Hello";
};
const makeUser = () => ({ name: "A" }); // return an object
```
---
### 🔹 Anonymous Function
> An anonymous function is a function without a name. It is mostly used as a callback or assigned to a variable.
```js
setTimeout(function () {
  console.log("done");
}, 1000);
```
---
### 🔹 Parameters vs Arguments
> Parameters are the variable names listed in the function definition. Arguments are the actual values passed when calling the function.
```js
function add(a, b) {} // a, b → parameters
add(2, 3); // 2, 3 → arguments
```
---
### 🔹 Default Parameters 🆕
> Default parameters give a parameter a fallback value when the argument is missing or undefined.
```js
function greet(name = "Guest") {
  return "Hi " + name;
}
greet(); // "Hi Guest"
```
---
### 🔹 Rest Parameters 🆕
> Rest parameters (...args) collect all remaining arguments into a real array. It must be the last parameter.
```js
function sum(...nums) {
  return nums.reduce((t, n) => t + n, 0);
}
sum(1, 2, 3); // 6
```
---
### 🔹 arguments Object
> arguments is an array-like object available inside normal functions (not arrow functions) that holds all passed arguments.
```js
function show() {
  console.log(arguments.length);
}
show(1, 2, 3); // 3
```
---
### 🔹 return
> The return statement stops the function and sends a value back to the caller. Without return, a function returns undefined.
---
### 🔹 First-Class Functions ⭐
> JavaScript functions are first-class citizens, which means they are treated like any other value: they can be stored in variables, passed as arguments and returned from other functions.
---
### 🔹 Callback Function
> A callback is a function passed as an argument to another function, to be called later inside that function.
```js
function process(name, callback) {
  callback(name);
}
process("Chinna", (n) => console.log("Hi " + n));
```
---
### 🔹 Higher-Order Function ⭐
> A higher-order function is a function that takes another function as an argument, returns a function, or both. Examples: map, filter, reduce, setTimeout.
```js
function multiplier(x) {
  return (n) => n * x; // returns a function
}
const double = multiplier(2);
double(5); // 10
```
---
### 🔹 IIFE (Immediately Invoked Function Expression)
> An IIFE is a function that runs immediately after it is defined. It creates a private scope so its variables do not pollute the global scope.
```js
(function () {
  const secret = 123;
  console.log("runs immediately");
})();
```
---
### 🔹 Pure Function
> A pure function always returns the same output for the same input and has no side effects (it does not change anything outside itself).
```js
const add = (a, b) => a + b; // ✅ pure
let total = 0;
const addToTotal = (n) => (total += n); // ❌ impure (changes outside variable)
```
---
### 🔹 Recursion
> Recursion is when a function calls itself to solve a smaller part of the problem. It must have a base case to stop, otherwise it causes a stack overflow.
```js
function factorial(n) {
  if (n <= 1) return 1; // base case
  return n * factorial(n - 1); // recursive call
}
factorial(5); // 120
```
---
### 🎯 Interview Questions
- Difference between function declaration and function expression?
- Difference between arrow functions and normal functions? ⭐
- What is a higher-order function? Give examples.
- What is a callback function?
- What are first-class functions?
- What is an IIFE and why was it used?
- What is a pure function?
- Difference between rest parameters and the arguments object?
### ✍️ Practice Task
- Write sum(...nums) using rest parameters.
- Write a recursive function to reverse a string.
- Write your own higher-order function repeat(fn, times).
