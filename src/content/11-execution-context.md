## Execution Context & Call Stack
Everything in JavaScript runs inside an execution context. The call stack keeps track of which function is running right now and which one to go back to.
---
### 🔹 Execution Context ⭐
> An execution context is the environment in which JavaScript code is evaluated and executed. It contains the variables, functions, the scope chain and the value of this for that piece of code.
---
### 🔹 Global Execution Context (GEC)
> The Global Execution Context is created first when a JavaScript program starts. It creates the global object (window in browsers), sets this to the global object, and stores global variables and functions. There is only one GEC.
---
### 🔹 Function Execution Context (FEC)
> A Function Execution Context is created every time a function is called. Each call gets its own new context with its own variables and arguments, and it is removed after the function finishes.
---
### 🔹 Two Phases of Execution Context ⭐
> Every execution context is created in two phases: the Creation (Memory) Phase and the Execution (Code) Phase.
1. Creation Phase (Memory Phase)
- Memory is allocated for variables and functions.
- var variables are stored as undefined.
- let and const are stored but not initialized (Temporal Dead Zone).
- Function declarations are stored completely.
- this and the scope chain are set.
1. Execution Phase (Code Phase)
- Code runs line by line.
- Values are assigned to variables.
- Functions are called, creating new execution contexts.
```js
var n = 2;
function square(num) {
  return num * num;
}
var result = square(n);

// Creation phase: n = undefined, square = {function}, result = undefined
// Execution phase: n = 2 → square(2) creates a new FEC → result = 4
```
---
### 🔹 Call Stack ⭐
> The call stack is a data structure that keeps track of execution contexts. It follows LIFO (Last In, First Out): when a function is called, its context is pushed on top, and when it returns, it is popped off.
```js
function first() {
  second();
  console.log("first done");
}
function second() {
  console.log("second done");
}
first();

// Stack: [GEC] → [GEC, first] → [GEC, first, second]
// → second pops → first pops → [GEC]
// Output: second done, first done
```
---
### 🔹 Stack Overflow
> A stack overflow happens when too many function calls are added to the call stack without returning, usually due to recursion without a base case. JavaScript throws RangeError: Maximum call stack size exceeded.
```js
function loop() {
  loop(); // no base case
}
loop(); // ❌ RangeError: Maximum call stack size exceeded
```
---
### 🎯 Interview Questions
- What is an execution context? What are its types?
- Explain the two phases of an execution context.
- What is the call stack and how does it work?
- What is a stack overflow?
- How does hoisting relate to the creation phase?
### ✍️ Practice Task
- Write three functions that call each other and draw the call stack on paper.
- Open Chrome DevTools → Sources, add a breakpoint and watch the Call Stack panel.
