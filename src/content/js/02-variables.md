## Variables
A variable is a named container used to store data so we can use and update it later in the program. JavaScript has three keywords to declare variables: var, let and const.
---
### 🔹 Variable
> A variable is a named memory location that stores a value. We use the variable name to read or change that value.
```js
let userName = "Chinna";
console.log(userName); // Chinna
```
---
### 🔹 var
> var is the old way (before ES6) to declare variables. It is function-scoped, can be re-declared and re-assigned, and is hoisted with the value undefined.
```js
var a = 1;
var a = 2; // ✅ re-declare allowed
a = 3; // ✅ re-assign allowed
```
---
### 🔹 let 🆕
> let declares a block-scoped variable. It can be re-assigned but cannot be re-declared in the same scope. It is hoisted but stays in the Temporal Dead Zone until its line runs.
```js
let count = 1;
count = 2; // ✅ re-assign allowed
// let count = 3; ❌ SyntaxError: already declared
```
---
### 🔹 const 🆕
> const declares a block-scoped variable that cannot be re-assigned or re-declared, and it must be initialized when declared. For objects and arrays, the reference is constant, but the inside values can still change.
```js
const PI = 3.14;
// PI = 3; ❌ TypeError: Assignment to constant variable

const user = { name: "A" };
user.name = "B"; // ✅ allowed (changing inside value)
// user = {}; ❌ not allowed (changing reference)
```
---
### 🔹 Declaration vs Initialization
> Declaration means creating the variable name. Initialization means giving the variable its first value.
```js
let x; // declaration → value is undefined
x = 10; // initialization / assignment
let y = 5; // declaration + initialization
```
---
### 🔹 Re-declare vs Re-assign
> Re-declare means declaring the same variable name again. Re-assign means giving a new value to an existing variable.
---
### ⚖️ var vs let vs const
| Keyword | Scope | Re-declare | Re-assign | Hoisting |
| var | Function | ✅ Yes | ✅ Yes | Yes (undefined) |
| let | Block | ❌ No | ✅ Yes | Yes (TDZ) |
| const | Block | ❌ No | ❌ No | Yes (TDZ) |
---
### 🔹 Naming Rules
> Variable names can contain letters, digits, _ and $, but cannot start with a digit and cannot be a reserved keyword. JavaScript names are case-sensitive.
- ✅ userName, _count, $price, total2
- ❌ 2total, let, user-name
- Use camelCase for variables and UPPER_CASE for fixed constants.
---
### 💡 Best Practice
- Use const by default.
- Use let only when the value must change.
- Avoid var in modern code.
---
### 🎯 Interview Questions
- What is the difference between var, let and const?
- Can we change the values inside a const object? Why?
- Why should we avoid var?
- What happens if we use a let variable before declaring it?
- What will this print: var a = 1; { var a = 2; } console.log(a); → 2 (var is not block-scoped)
### ✍️ Practice Task
- Declare the same name with var twice and with let twice, and see the difference.
- Create a const array and push a new value into it.
