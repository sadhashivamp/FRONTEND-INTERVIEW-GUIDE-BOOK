## Introduction & How JavaScript Runs
JavaScript is a high-level, single-threaded, dynamically typed programming language used to make web pages interactive. Today it also runs on servers (Node.js), mobile apps and desktop apps.
---
### 🔹 What is JavaScript?
> JavaScript is a lightweight, JIT-compiled, single-threaded programming language that lets us add logic and interactivity to web pages, such as handling clicks, updating content and calling APIs.
---
### 🔹 Where JavaScript Runs
> JavaScript runs inside a JavaScript runtime. In the browser, the runtime gives us the DOM, fetch and timers. In Node.js, the runtime gives us the file system, HTTP servers and other server features.
- Browser → Chrome (V8), Firefox (SpiderMonkey), Safari (JavaScriptCore)
- Server → Node.js (V8)
---
### 🔹 JavaScript Engine
> A JavaScript engine is a program that reads our JavaScript code, converts it into machine code and executes it. Example: Google's V8 engine used in Chrome and Node.js.
Steps inside the engine:
1. Parsing → code is converted into an AST (Abstract Syntax Tree)
1. Interpreter → AST is converted into bytecode and starts running quickly
1. Compiler (JIT) → frequently used (hot) code is optimized into fast machine code
---
### 🔹 Compilation vs Interpretation
> Compilation converts the whole code into machine code before running. Interpretation reads and runs the code line by line. JavaScript uses JIT (Just-In-Time) compilation, which mixes both: it starts by interpreting and then compiles hot code for better speed.
---
### 🔹 Single-Threaded
> JavaScript is single-threaded, which means it has only one call stack and can execute only one task at a time. Async tasks (timers, API calls) are handled with the help of Web APIs and the Event Loop.
---
### 🔹 Dynamically Typed
> In JavaScript, a variable's type is decided at runtime, not when we write the code. The same variable can hold a number first and a string later.
```js
let value = 10; // number
value = "Chinna"; // now string — allowed
```
---
### 🔹 console Methods
> The console object is used to print messages for debugging in the browser DevTools or the terminal.
```js
console.log("normal message");
console.error("error message");
console.warn("warning message");
console.table([{ name: "A" }, { name: "B" }]);
```
---
### 🔹 Comments
> Comments are notes in the code that JavaScript ignores while running. They explain the code to other developers.
```js
// single-line comment
/* multi-line
   comment */
```
---
### 🔹 Strict Mode
> Strict mode is a restricted version of JavaScript enabled with "use strict". It throws errors for unsafe actions (like using undeclared variables) and makes code safer and easier to debug. ES6 modules and classes are in strict mode by default.
```js
"use strict";
x = 10; // ❌ ReferenceError: x is not defined
```
---
### 🎯 Interview Questions
- What is JavaScript and why is it called single-threaded?
- What is a JavaScript engine? Name some engines.
- What is JIT compilation?
- Is JavaScript compiled or interpreted?
- What is the difference between JavaScript and Node.js?
- What is strict mode and what are its benefits?
### ✍️ Practice Task
- Open the browser console and try console.log, console.table and console.error.
- Write a small file with "use strict" and try using a variable without declaring it.
