## Deep Copy, Shallow Copy & Object Cloning
Deep Copy and Shallow Copy are techniques used to copy objects and arrays in JavaScript.
---
### 🔹 Shallow Copy
> A shallow copy creates a new object but copies only the first level. Nested objects are still shared between the original and copied object.
```js
const user = {
  name: "John",
  address: { city: "Hyderabad" },
};
const copy = { ...user };
copy.address.city = "Chennai";
console.log(user.address.city); // Chennai
console.log(copy.address.city); // Chennai
```
---
### 🔹 Deep Copy
> A deep copy creates a completely independent copy, including all nested objects and arrays.
```js
const user = {
  name: "John",
  address: { city: "Hyderabad" },
};
const copy = JSON.parse(JSON.stringify(user));
copy.address.city = "Mumbai";
console.log(user.address.city); // Hyderabad
console.log(copy.address.city); // Mumbai
```
---
### 🔹 Object Cloning
> Object cloning is the process of creating a copy of an object.
---
### 🔹 Spread Operator (...)
> The spread operator creates a shallow copy of an object or array.
---
### 🔹 Object.assign()
> Object.assign() creates a shallow copy by copying properties from one object to another.
```js
const user = { name: "John" };
const copy = Object.assign({}, user);
copy.name = "David";
console.log(user.name); // John
console.log(copy.name); // David
```
---
### 🔹 structuredClone()
> structuredClone() creates a deep copy of an object, including nested objects and arrays.
```js
const user = {
  name: "John",
  address: { city: "Hyderabad" },
};
const copy = structuredClone(user);
copy.address.city = "Chennai";
console.log(user.address.city); // Hyderabad
console.log(copy.address.city); // Chennai
```
---
### ⚖️ Shallow Copy vs Deep Copy
| Shallow Copy | Deep Copy |
| Copies first level only | Copies all nested levels |
| Nested objects are shared | Nested objects are independent |
| Faster | Slightly slower |
| Uses Spread / Object.assign() | Uses structuredClone() |
---
### ⚖️ Spread vs Object.assign()
| Spread | Object.assign() |
| Modern syntax | Older method |
| Shallow copy | Shallow copy |
| Easy to read | Copies properties to target object |
