## Operators
Operators are special symbols used to perform operations on values (operands), like adding numbers, comparing values or combining conditions.
---
### 🔹 Arithmetic Operators
> Arithmetic operators perform math operations: + (add), - (subtract), * (multiply), / (divide), % (remainder), ** (power), ++ (increment), -- (decrement).
```js
10 % 3; // 1
2 ** 3; // 8
let i = 5;
i++; // post-increment: returns 5, then i becomes 6
++i; // pre-increment: i becomes 7, then returns 7
```
---
### 🔹 Assignment Operators
> Assignment operators assign values to variables: =, +=, -=, *=, /=, %=.
```js
let x = 10;
x += 5; // x = x + 5 → 15
```
---
### 🔹 Comparison Operators
> Comparison operators compare two values and return true or false: ==, ===, !=, !==, >, <, >=, <=.
```js
5 == "5"; // true → compares value after type conversion
5 === "5"; // false → compares value AND type
```
---
### 🔹 Logical Operators
> Logical operators combine conditions: && (AND), || (OR), ! (NOT). In JavaScript they return one of the actual values, not always true/false.
```js
true && false; // false
true || false; // true
!true; // false
```
---
### 🔹 Short-Circuit Evaluation ⭐
> Short-circuit means JavaScript stops checking as soon as the result is known. && returns the first falsy value (or the last value). || returns the first truthy value (or the last value).
```js
0 && "hi"; // 0
"a" && "b"; // "b"
null || "default"; // "default"
isLoggedIn && showDashboard(); // runs only if isLoggedIn is truthy
```
---
### 🔹 Ternary Operator
> The ternary operator is a short form of if-else: condition ? valueIfTrue : valueIfFalse.
```js
const status = age >= 18 ? "Adult" : "Minor";
```
---
### 🔹 Nullish Coalescing (??) 🆕 ⭐
> The ?? operator returns the right-side value only when the left side is null or undefined. Unlike ||, it does not treat 0, "" or false as empty.
```js
0 || 10; // 10 → 0 is falsy
0 ?? 10; // 0 → 0 is not null/undefined
null ?? "guest"; // "guest"
```
---
### 🔹 Optional Chaining (?.) 🆕 ⭐
> Optional chaining safely accesses nested properties. If any part is null or undefined, it returns undefined instead of throwing an error.
```js
const user = {};
user.address.city; // ❌ TypeError
user.address?.city; // ✅ undefined
user.getName?.(); // call only if the method exists
```
---
### 🔹 Logical Assignment (||=, &&=, ??=) 🆕
> Logical assignment operators combine a logical check with assignment.
```js
let a = null;
a ??= 5; // a = 5 (only if a is null/undefined)
let b = 0;
b ||= 10; // b = 10 (only if b is falsy)
let c = 1;
c &&= 2; // c = 2 (only if c is truthy)
```
---
### 🔹 typeof, instanceof, in
> typeof returns the type of a value. instanceof checks if an object was created from a class/constructor. in checks if a property exists in an object.
```js
[] instanceof Array; // true
"name" in { name: "A" }; // true
```
---
### 🎯 Interview Questions
- What is the difference between == and ===?
- What is the difference between || and ???
- What is short-circuit evaluation? Give a real use case.
- What does optional chaining do?
- Difference between i++ and ++i?
- Output: console.log("5" + 3, "5" - 3) → "53" 2
### ✍️ Practice Task
- Write a function that shows a default name using ?? if the name is null.
- Safely read user?.address?.city from an object with no address.
