## Hoisting & Temporal Dead Zone
Hoisting explains why we can sometimes use variables and functions before the line where they are written. It happens because of the creation (memory) phase of the execution context.
---
### 🔹 Hoisting ⭐
> Hoisting is JavaScript's behavior of allocating memory for variable and function declarations during the creation phase, before the code runs. It looks like declarations are moved to the top of their scope, but the code is not physically moved.
---
### 🔹 var Hoisting
> var variables are hoisted and initialized with undefined, so using them before declaration gives undefined instead of an error.
```js
console.log(a); // undefined
var a = 10;
console.log(a); // 10
```
---
### 🔹 let & const Hoisting
> let and const are also hoisted, but they are not initialized. Accessing them before their declaration line throws a ReferenceError because they are in the Temporal Dead Zone.
```js
console.log(b); // ❌ ReferenceError: Cannot access 'b' before initialization
let b = 20;
```
---
### 🔹 Function Declaration Hoisting
> Function declarations are fully hoisted with their complete body, so they can be called before they are defined.
```js
greet(); // "Hello"
function greet() {
  console.log("Hello");
}
```
---
### 🔹 Function Expression & Arrow Function Hoisting
> Function expressions and arrow functions follow the hoisting rules of their variable (var, let or const), so they cannot be called before the definition.
```js
sayHi(); // ❌ TypeError: sayHi is not a function (var → undefined)
var sayHi = function () {};

sayBye(); // ❌ ReferenceError (const → TDZ)
const sayBye = () => {};
```
---
### 🔹 Temporal Dead Zone (TDZ) ⭐
> The Temporal Dead Zone is the time between the start of a scope and the line where a let or const variable is declared. During this time the variable exists in memory but cannot be accessed.
```js
{
  // TDZ for x starts here
  console.log(x); // ❌ ReferenceError
  let x = 5; // TDZ ends here
  console.log(x); // 5
}
```
---
### 📋 Summary Table
| Declaration | Hoisted? | Initial value | Use before declaration |
| var | ✅ | undefined | undefined |
| let | ✅ | not initialized (TDZ) | ReferenceError |
| const | ✅ | not initialized (TDZ) | ReferenceError |
| function declaration | ✅ | full function | works |
| function expression / arrow | depends on var/let/const | — | TypeError / ReferenceError |
---
### ⚠️ Tricky Output Questions
```js
var x = 1;
function test() {
  console.log(x); // undefined → local var x is hoisted
  var x = 2;
}
test();
```
---
### 🎯 Interview Questions
- What is hoisting?
- Are let and const hoisted?
- What is the Temporal Dead Zone?
- Difference between "x is not defined" and "x is undefined"?
- Why does calling a var function expression early give TypeError and not ReferenceError?
### ✍️ Practice Task
- Predict the output of the tricky question, then run it.
- Call a function declaration and an arrow function before defining them, and compare the errors.
