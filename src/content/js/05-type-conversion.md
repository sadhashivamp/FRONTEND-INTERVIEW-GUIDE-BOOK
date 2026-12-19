## Type Conversion
Type conversion means changing a value from one data type to another, like string to number. It can happen automatically (implicit) or manually by us (explicit).
---
### 🔹 Implicit Coercion
> Implicit coercion is when JavaScript automatically converts a value from one type to another during an operation.
```js
"5" + 2; // "52" → + with a string joins as string
"5" - 2; // 3 → - converts string to number
"5" * "2"; // 10
true + 1; // 2 → true becomes 1
[] + []; // ""
[] + {}; // "[object Object]"
```
---
### 🔹 Explicit Conversion
> Explicit conversion is when we manually convert a value using functions like Number(), String() and Boolean().
```js
Number("42"); // 42
Number("42px"); // NaN
parseInt("42px"); // 42
String(100); // "100"
Boolean(""); // false
!!"hello"; // true → quick boolean conversion
```
---
### 🔹 == vs === ⭐
> == (loose equality) compares values after converting them to the same type. === (strict equality) compares both value and type without any conversion. Always prefer ===.
```js
0 == "0"; // true
0 === "0"; // false
null == undefined; // true
null === undefined; // false
"" == 0; // true
```
---
### 🔹 Object.is()
> Object.is() compares two values like ===, but handles two special cases correctly: NaN is equal to NaN, and +0 is not equal to -0.
```js
Object.is(NaN, NaN); // true
Object.is(0, -0); // false
```
---
### 🔹 Truthy & Falsy ⭐
> Falsy values are values that become false when converted to boolean. There are only 8 falsy values: false, 0, -0, 0n, "" (empty string), null, undefined and NaN. Every other value is truthy.
```js
if ("0") console.log("truthy"); // ✅ runs → non-empty string
if ([]) console.log("truthy"); // ✅ runs → empty array is truthy
if ({}) console.log("truthy"); // ✅ runs → empty object is truthy
```
---
### ⚠️ Tricky Cases
```js
console.log(1 + "2" + 3); // "123"
console.log(1 + 2 + "3"); // "33"
console.log("10" / "2"); // 5
console.log(true + true); // 2
console.log([] == false); // true
```
---
### 🎯 Interview Questions
- What is type coercion? Implicit vs explicit?
- What is the difference between == and ===?
- List all falsy values in JavaScript.
- Is an empty array truthy or falsy?
- What is the output of 1 + "2" + 3 and 1 + 2 + "3"?
- What is the difference between Number() and parseInt()?
### ✍️ Practice Task
- Test every falsy value inside an if condition.
- Predict the outputs in the Tricky Cases section, then run them.
