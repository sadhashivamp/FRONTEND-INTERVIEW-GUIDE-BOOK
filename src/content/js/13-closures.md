## Closures
A closure is a function that remembers and can access variables from its outer (lexical) scope even after the outer function has finished executing.
---
### 🔹 Closure
> A closure is created when an inner function remembers variables from its outer function.
---
### 🔹 Lexical Scope
> Lexical scope means a function can access variables from its parent scope where it was defined.
---
### 🔹 Outer Function
> The function that contains another function.
---
### 🔹 Inner Function
> The function defined inside another function.
---
### 🔹 Private Variables
> Variables inside a closure cannot be accessed directly from outside, making them private.
---
### 🔹 Data Encapsulation
> Closures help hide data and expose only the required functionality.
---
### 🧪 Basic Closure Example
```js
function outer() {
  let message = "Hello";
  function inner() {
    console.log(message);
  }
  return inner;
}

const result = outer();
result(); // Hello
```
---
### 🧪 Closure with Counter
```js
function counter() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}
const increment = counter();
increment(); // 1
increment(); // 2
increment(); // 3
```
---
### 🧪 Private Variable Example
```js
function bankAccount() {
  let balance = 1000;
  return {
    deposit(amount) {
      balance += amount;
      console.log(balance);
    },
    getBalance() {
      console.log(balance);
    },
  };
}
const account = bankAccount();
account.deposit(500); // 1500
account.getBalance(); // 1500
```
---
### 🧪 Lexical Scope Example
```js
let company = "OpenAI";
function outer() {
  let team = "Frontend";
  function inner() {
    console.log(company); // OpenAI
    console.log(team); // Frontend
  }
  inner();
}
outer();
```
---
### 🧪 Function Returning Function
```js
function greet(name) {
  return function () {
    console.log(`Hello ${name}`);
  };
}
const user = greet("John");
user(); // Hello John
```
---
### 🧪 Closure in setTimeout()
```js
function showMessage() {
  let message = "React";
  setTimeout(() => {
    console.log(message);
  }, 1000);
}
showMessage(); // React (after 1 second)
```
---
### ⚖️ Scope vs Closure
| Scope | Closure |
| Defines variable accessibility | Remembers variables from outer scope |
| Available during execution | Available even after outer function finishes |
| Created by blocks/functions | Created when inner function is returned |
---
### ⚖️ Lexical Scope vs Closure
| Lexical Scope | Closure |
| Scope determined by where function is defined | Function remembers lexical scope |
| Exists for all functions | Created when inner function accesses outer variables |
---
### 🌍 Real-world Uses of Closures
- Data hiding (Private variables)
- Counters
- Memoization
- Event handlers
- Callbacks
- setTimeout() / setInterval()
- Function factories
- React Hooks (useState, useEffect rely on closure concepts)
---
### ⚠️ What will be the output?
```js
function outer() {
  let count = 1;
  return function () {
    console.log(count++);
  };
}
const fn = outer();
fn(); // 1
fn(); // 2
fn(); // 3
```
---
### ⭐ Quick Revision
- Closure = Function + Remembered Outer Variables.
- Inner function remembers outer variables.
- Works even after the outer function finishes.
- Closures preserve state.
- Used for private variables and data encapsulation.
- Based on lexical scope.
- Common uses: counters, callbacks, timers, memoization, React Hooks.
---
### 🎯 Interview Questions
- What is a Closure? → A function that remembers variables from its outer scope even after the outer function has finished executing.
- Why do we use Closures? → To preserve state, create private variables, and implement data encapsulation.
- What is Lexical Scope? → A function can access variables from its parent scope where it was defined.
- Can a Closure modify outer variables? → Yes. A closure can both read and modify variables from its outer scope.
- Where are Closures used? → Counters, callbacks, event handlers, timers, memoization, and React Hooks.
