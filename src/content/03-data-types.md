## Data Types
A data type tells what kind of value a variable holds. JavaScript has 8 data types: 7 primitive types and 1 non-primitive type (object).
---
### 🔹 Primitive Types
> Primitive types are simple, single values that are immutable (cannot be changed) and are copied by value. JavaScript has 7 primitive types: string, number, boolean, undefined, null, symbol and bigint.
```js
let name = "Chinna"; // string
let age = 28; // number
let isDev = true; // boolean
let x; // undefined
let data = null; // null
let id = Symbol("id"); // symbol
let big = 12345678901234567890n; // bigint
```
---
### 🔹 Non-Primitive (Reference) Types
> Non-primitive types are objects, which can hold many values together. Arrays and functions are also objects. They are stored in heap memory and the variable holds only a reference (address) to them.
```js
let user = { name: "A" }; // object
let nums = [1, 2, 3]; // array (object)
function greet() {} // function (object)
```
---
### 🔹 Primitive vs Reference (Pass by Value vs Pass by Reference) ⭐
> When we copy a primitive, a new independent copy of the value is created. When we copy an object, only the reference is copied, so both variables point to the same object and a change in one is seen in the other.
```js
let a = 10;
let b = a;
b = 20;
console.log(a); // 10 → not affected

let obj1 = { n: 1 };
let obj2 = obj1;
obj2.n = 99;
console.log(obj1.n); // 99 → same object
```
---
### 🔹 typeof
> typeof is an operator that returns the type of a value as a string.
```js
typeof "hi"; // "string"
typeof 10; // "number"
typeof true; // "boolean"
typeof undefined; // "undefined"
typeof null; // "object" ⚠️ old JS bug
typeof []; // "object"
typeof function(){}; // "function"
typeof Symbol(); // "symbol"
typeof 10n; // "bigint"
```
---
### 🔹 undefined
> undefined means a variable has been declared but no value has been assigned yet. JavaScript sets it automatically.
---
### 🔹 null
> null means "no value" or "empty" and it is assigned intentionally by the developer.
```js
null == undefined; // true
null === undefined; // false
```
---
### 🔹 NaN
> NaN means "Not a Number". It is the result of an invalid math operation. Its type is number, and NaN is not equal to itself.
```js
"abc" * 2; // NaN
typeof NaN; // "number"
NaN === NaN; // false
Number.isNaN(NaN); // true
```
---
### 🔹 Symbol 🆕
> Symbol creates a unique and immutable value, mostly used as unique object keys so they do not clash with other keys.
```js
Symbol("id") === Symbol("id"); // false → always unique
```
---
### 🔹 BigInt 🆕
> BigInt is used to store integers larger than Number.MAX_SAFE_INTEGER (2^53 - 1). We create it by adding n at the end of a number.
---
### 🎯 Interview Questions
- How many data types are there in JavaScript?
- What is the difference between primitive and reference types?
- What is the difference between null and undefined?
- Why does typeof null return "object"?
- Why is NaN === NaN false? How do you check for NaN?
- How do you check if a value is an array? → Array.isArray()
### ✍️ Practice Task
- Run typeof on every data type and note the results.
- Copy an object to another variable, change it, and see both values.
