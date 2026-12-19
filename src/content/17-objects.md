## Objects
Objects are used to store data as key-value pairs. Each key is called a property, and each property can store any type of value, including functions (methods).
---
### 🔹 Object
> An object is a collection of key-value pairs used to store related data.
```js
const user = {
  name: "John",
  age: 25,
};
console.log(user); // { name: "John", age: 25 }
```
---
### 🔹 Property
> A property is a key-value pair inside an object.
```js
const user = { name: "John" };
user.age = 25; // add
user.name = "David"; // update
delete user.age; // delete
console.log(user); // { name: "David" }
```
---
### 🔹 Method
> A method is a function stored as a property inside an object.
```js
const user = {
  name: "John",
  greet() {
    console.log(`Hello ${this.name}`);
  },
};
user.greet(); // Hello John
```
---
### 🔹 Dot Notation & Bracket Notation
> Dot notation is used to access or update object properties using the dot (.) operator. Bracket notation is used to access object properties using square brackets ([]).
```js
const user = { name: "John", age: 25 };
console.log(user.name); // John
console.log(user["age"]); // 25
```
---
### 🔹 Object.keys()
> Object.keys() returns an array of all property names (keys) in an object.
```js
const user = { name: "John", age: 25 };
console.log(Object.keys(user)); // ["name", "age"]
```
---
### 🔹 Object.values()
> Object.values() returns an array of all property values.
```js
const user = { name: "John", age: 25 };
console.log(Object.values(user)); // ["John", 25]
```
---
### 🔹 Object.entries()
> Object.entries() returns an array of key-value pairs.
```js
const user = { name: "John", age: 25 };
console.log(Object.entries(user));
// [["name", "John"], ["age", 25]]
```
---
### 🔹 Object.assign()
> Object.assign() copies properties from one or more objects into a target object.
```js
const user = { name: "John" };
const details = { age: 25 };
const result = Object.assign({}, user, details);
console.log(result); // { name: "John", age: 25 }
```
---
### 🔹 Spread Operator (...)
> The spread operator copies or merges object properties into a new object.
```js
const user = { name: "John" };
const details = { age: 25 };
const result = { ...user, ...details };
console.log(result); // { name: "John", age: 25 }
```
---
### 🔹 Object.freeze()
> Object.freeze() prevents adding, deleting, or modifying object properties.
```js
const user = { name: "John" };
Object.freeze(user);
user.name = "David";
console.log(user); // { name: "John" }
```
---
### 🔹 Object.seal()
> Object.seal() prevents adding or deleting properties but allows modifying existing ones.
```js
const user = { name: "John" };
Object.seal(user);
user.name = "David";
user.age = 25;
console.log(user); // { name: "David" }
```
---
### 🔹 hasOwnProperty()
> hasOwnProperty() checks whether a property exists directly on an object.
```js
const user = { name: "John" };
console.log(user.hasOwnProperty("name")); // true
console.log(user.hasOwnProperty("age")); // false
```
---
### 🔹 Destructuring
> Destructuring extracts properties from an object into variables.
```js
const user = { name: "John", age: 25 };
const { name, age } = user;
console.log(name); // John
console.log(age); // 25
```
---
### 🔹 Loop through Object
```js
const user = { name: "John", age: 25 };
for (let key in user) {
  console.log(key, user[key]); // name John, age 25
}
```
---
### 🔹 Getters & Setters on Objects
> get and set let a property run a function when it is read or written, while still looking like a normal property.
```js
const user = {
  first: "Sadha",
  last: "Shivam",
  get fullName() {
    return `${this.first} ${this.last}`;
  },
  set fullName(v) {
    [this.first, this.last] = v.split(" ");
  },
};
user.fullName; // "Sadha Shivam"
user.fullName = "Chinna P";
user.first; // "Chinna"
```
---
### 🔹 Object.defineProperty()
> defineProperty() adds a property with fine control: writable (can change), enumerable (shows in loops/keys), configurable (can be deleted or redefined). All three default to false.
```js
const config = {};
Object.defineProperty(config, "apiKey", {
  value: "abc",
  writable: false,
  enumerable: false,
});
config.apiKey = "xyz"; // ignored (error in strict mode)
Object.keys(config); // [] → not enumerable
```
---
### 🔹 Proxy & Reflect 🆕
> A Proxy wraps an object and intercepts operations like reading, writing and deleting properties through "traps". Reflect provides the default behaviour for each trap. Used for validation, logging and reactivity (Vue 3 uses Proxy).
```js
const user = { name: "A", age: 25 };

const safeUser = new Proxy(user, {
  get(target, key) {
    return key in target ? Reflect.get(target, key) : `No ${String(key)}`;
  },
  set(target, key, value) {
    if (key === "age" && typeof value !== "number") {
      throw new TypeError("Age must be a number");
    }
    return Reflect.set(target, key, value);
  },
});

safeUser.city; // "No city"
safeUser.age = "old"; // ❌ TypeError
```
---
### 🔹 Optional: Object.groupBy() 🆕
> Object.groupBy() (ES2024) groups array items into an object by a key returned from a callback.
```js
const people = [{ name: "A", dept: "UI" }, { name: "B", dept: "API" }, { name: "C", dept: "UI" }];
Object.groupBy(people, (p) => p.dept);
// { UI: [{...A}, {...C}], API: [{...B}] }
```
---
### ⚖️ Dot vs Bracket Notation
| Dot Notation | Bracket Notation |
| obj.name | obj["name"] |
| Easy to read | Dynamic keys |
| Static property access | Dynamic property access |
---
### ⚖️ Object.freeze() vs Object.seal()
| Object.freeze() | Object.seal() |
| Cannot add properties | Cannot add properties |
| Cannot delete properties | Cannot delete properties |
| Cannot modify properties | Can modify existing properties |
---
### ⚖️ Object.keys() vs values() vs entries()
| Method | Returns |
| Object.keys() | Array of keys |
| Object.values() | Array of values |
| Object.entries() | Array of key-value pairs |
---
### 🎯 Interview Questions
- What is an Object? → A collection of key-value pairs used to store related data.
- Difference between Object and Array? → Objects store data as key-value pairs, whereas arrays store ordered collections using indexes.
- Difference between Dot and Bracket Notation? → Dot notation is for known property names; bracket notation is for dynamic property names.
- Difference between Object.freeze() and Object.seal()? → freeze() prevents any modification, while seal() allows updating existing properties but prevents adding or deleting.
- What does Object.keys() return? → An array containing all the property names of an object.
- What does Object.entries() return? → An array of key-value pairs.
- What is a getter/setter? → A property backed by a function that runs on read (get) or write (set).
- What is a Proxy? → A wrapper that intercepts operations on an object (get, set, delete) using traps.
- What are writable, enumerable and configurable? → Property flags controlling change, visibility in loops, and deletion/redefinition.
