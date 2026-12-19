## Scope & Scope Chain
Scope decides where a variable can be accessed in the code. If a variable is outside the current scope, it cannot be used there.
---
### 🔹 Scope
> Scope is the area of the code where a variable is defined and can be accessed. JavaScript has global scope, function scope and block scope.
---
### 🔹 Global Scope
> A variable declared outside all functions and blocks is in the global scope and can be accessed from anywhere in the program.
```js
const appName = "PPS Store"; // global
function show() {
  console.log(appName); // ✅ accessible
}
```
---
### 🔹 Function Scope
> Variables declared inside a function (with var, let or const) can only be accessed inside that function.
```js
function test() {
  var a = 10;
}
console.log(a); // ❌ ReferenceError
```
---
### 🔹 Block Scope 🆕
> Variables declared with let and const inside a block { } (like if, for) can only be accessed inside that block. var ignores block scope.
```js
if (true) {
  let x = 1;
  var y = 2;
}
console.log(y); // 2 → var leaks out
console.log(x); // ❌ ReferenceError
```
---
### 🔹 Lexical Scope ⭐
> Lexical scope means a function can access variables from the place where it was written (defined), not from where it is called. Inner functions can access outer variables, but outer functions cannot access inner variables.
```js
function outer() {
  const msg = "Hello";
  function inner() {
    console.log(msg); // ✅ uses outer variable
  }
  inner();
}
```
---
### 🔹 Scope Chain ⭐
> The scope chain is the process JavaScript uses to find a variable: it first looks in the current scope, then in the outer (parent) scope, and keeps going up until the global scope. If it is not found anywhere, it throws a ReferenceError.
```js
const a = "global";
function one() {
  const b = "one";
  function two() {
    const c = "two";
    console.log(a, b, c); // global one two
  }
  two();
}
one();
```
---
### 🔹 Shadowing
> Shadowing happens when a variable in an inner scope has the same name as a variable in an outer scope. The inner variable hides (shadows) the outer one inside that scope.
```js
let name = "Outer";
function show() {
  let name = "Inner";
  console.log(name); // Inner
}
show();
console.log(name); // Outer
```
---
### 🔹 Illegal Shadowing
> Illegal shadowing is when we try to shadow a let variable with var inside a block. It throws a SyntaxError because var would leak to the same outer scope.
```js
let a = 1;
{
  var a = 2; // ❌ SyntaxError
}
```
---
### 🎯 Interview Questions
- What is scope? What types of scope exist in JavaScript?
- What is the difference between function scope and block scope?
- What is lexical scope?
- What is the scope chain?
- What is variable shadowing? What is illegal shadowing?
### ✍️ Practice Task
- Create three nested functions and log variables from each level.
- Try var and let inside an if block and log them outside.
