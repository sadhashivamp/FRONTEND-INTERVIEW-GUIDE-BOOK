## Error Handling
Errors happen: bad input, failed API calls, bugs. Error handling lets the program catch these problems, show a useful message and keep running instead of crashing.
---
### 🔹 try...catch ⭐
> try runs code that might fail. If an error is thrown inside it, execution jumps to catch, which receives the error object. Code after the block keeps running.
```js
try {
  const data = JSON.parse("{ bad json }");
} catch (error) {
  console.log(error.name); // SyntaxError
  console.log(error.message); // Unexpected token...
}
console.log("App still running ✅");
```
---
### 🔹 finally
> finally runs after try and catch no matter what, even if there was a return or an error. It is used for cleanup like closing loaders or connections.
```js
function load() {
  try {
    return "data";
  } finally {
    console.log("cleanup runs"); // still runs before returning
  }
}
```
---
### 🔹 throw
> throw creates our own error and stops the current function. We should throw Error objects (not strings) so we get a message and a stack trace.
```js
function withdraw(balance, amount) {
  if (amount > balance) {
    throw new Error("Insufficient balance");
  }
  return balance - amount;
}
```
---
### 🔹 The Error Object
> Every error has a name (type), a message (description) and a stack (where it happened).
```js
const err = new Error("Something broke");
err.name; // "Error"
err.message; // "Something broke"
err.stack; // file and line details
```
---
### 🔹 Built-in Error Types
- ReferenceError → using a variable that does not exist
- TypeError → wrong type, like calling undefined as a function
- SyntaxError → invalid code or invalid JSON
- RangeError → value out of range, like stack overflow or new Array(-1)
```js
x; // ReferenceError: x is not defined
null.name; // TypeError: Cannot read properties of null
JSON.parse("{"); // SyntaxError
new Array(-1); // RangeError: Invalid array length
```
---
### 🔹 Custom Errors
> We can extend the Error class to create our own error types. This lets us check the type with instanceof and handle each case differently.
```js
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

try {
  throw new ValidationError("Email is required", "email");
} catch (err) {
  if (err instanceof ValidationError) {
    showFieldError(err.field, err.message);
  } else {
    throw err; // re-throw errors we don't handle
  }
}
```
---
### 🔹 try...catch Does Not Catch Async Callbacks ⭐
> try/catch only catches errors thrown while the try block is running. An error inside a setTimeout callback or a .then() callback happens later, so the outer try/catch misses it.
```js
try {
  setTimeout(() => {
    throw new Error("later"); // ❌ NOT caught → uncaught error
  }, 0);
} catch (e) {
  console.log("never runs");
}

// ✅ For promises: use .catch() or await inside try/catch
try {
  await fetchData();
} catch (e) {
  console.log("caught");
}
```
---
### 🔹 Unhandled Promise Rejections
> A rejected promise with no .catch() (or try/catch around its await) causes an "unhandled rejection" error. Global listeners can log them as a safety net.
```js
window.addEventListener("unhandledrejection", (event) => {
  console.error("Unhandled:", event.reason);
});

window.addEventListener("error", (event) => {
  console.error("Uncaught:", event.message);
});
```
---
### 🔹 Error Handling in React (bonus)
> In React, an Error Boundary catches errors during rendering of its child components and shows a fallback UI. It does not catch errors in event handlers or async code, which still need try/catch.
---
### 🎯 Interview Questions
- What is the purpose of finally? → Cleanup code that runs whether or not an error happened.
- Why should we throw new Error() instead of a string? → Error objects have a name, message and stack trace.
- Name some built-in error types. → ReferenceError, TypeError, SyntaxError, RangeError.
- Does try/catch catch errors in setTimeout callbacks? → No, the callback runs later, outside the try block.
- How do you handle errors with async/await? → Wrap the await in try/catch.
- How do you create a custom error? → class MyError extends Error and set this.name.
### ✍️ Practice Task
- Write safeParse(str) that returns null instead of throwing on invalid JSON.
- Create a NotFoundError class and throw it when a fetch returns 404.
- Add a global unhandledrejection listener and trigger it with Promise.reject().
