## this Keyword
this refers to the object that is currently executing the function. Its value is not fixed — it depends on HOW the function is called (except arrow functions, which take this from their surroundings).
---
### 🔹 this ⭐
> this is a special keyword that refers to the object that is calling the function. Its value is decided at runtime, based on how the function is called.
---
### 🔹 this in Global Scope
> In the global scope, this refers to the global object: window in browsers (in Node.js modules it is an empty object {}).
```js
console.log(this); // window (browser)
```
---
### 🔹 this in a Normal Function
> In a normal function called on its own, this is the global object in non-strict mode and undefined in strict mode.
```js
function show() {
  console.log(this);
}
show(); // window (non-strict) / undefined (strict mode)
```
---
### 🔹 this in an Object Method ⭐
> When a function is called as a method of an object (obj.method()), this refers to the object before the dot.
```js
const user = {
  name: "Chinna",
  greet() {
    console.log(this.name);
  },
};
user.greet(); // "Chinna"

const fn = user.greet;
fn(); // undefined → lost the object (called alone)
```
---
### 🔹 this in an Arrow Function ⭐
> Arrow functions do not have their own this. They take this from the surrounding (lexical) scope where they are defined.
```js
const user = {
  name: "Chinna",
  greet: () => console.log(this.name), // ❌ this = outer (window)
  greetLater() {
    setTimeout(() => {
      console.log(this.name); // ✅ "Chinna" → arrow uses greetLater's this
    }, 1000);
  },
};
```
---
### 🔹 this with new (Constructor / Class)
> When a function is called with new, or inside a class, this refers to the new object being created.
```js
class Person {
  constructor(name) {
    this.name = name; // this = new object
  }
}
const p = new Person("A");
```
---
### 🔹 this in Event Handlers
> In a normal function used as a DOM event handler, this refers to the element that received the event. In an arrow function handler, this comes from the outer scope.
```js
button.addEventListener("click", function () {
  console.log(this); // the button element
});
```
---
### 🔹 Explicit Binding (call, apply, bind)
> call, apply and bind let us set the value of this manually. (See the Call, Apply, Bind & Prototypes topic.)
```js
function hello() { console.log(this.name); }
hello.call({ name: "Ravi" }); // "Ravi"
```
---
### 🔹 Rules Priority (high → low)
1. new binding → new object
1. Explicit binding → call / apply / bind
1. Implicit binding → obj.method()
1. Default binding → window / undefined (strict)
- Arrow functions ignore all of these and use lexical this.
---
### 🎯 Interview Questions
- What is this in JavaScript?
- What is the value of this inside an arrow function?
- Why does this become undefined when we store a method in a variable?
- What is this inside an event listener?
- What are the rules for deciding the value of this?
### ✍️ Practice Task
- Create an object with a normal method and an arrow method, and log this.name in both.
- Fix a lost this using bind.
