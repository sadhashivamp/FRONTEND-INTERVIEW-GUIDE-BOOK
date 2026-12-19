## Functions in TypeScript
In TypeScript we add types to function parameters and return values, so wrong arguments or wrong return values are caught before running the code.
---
### 🔹 Parameter & Return Types
> Each parameter gets a type, and the return type is written after the parentheses. The return type is usually inferred, but writing it makes the intent clear.
```ts
function add(a: number, b: number): number {
  return a + b;
}
const multiply = (a: number, b: number): number => a * b;
add(2, "3"); // ❌ Error
```
---
### 🔹 Optional Parameters
> A parameter with ? is optional. Its type becomes T | undefined. Optional parameters must come after required ones.
```ts
function greet(name: string, title?: string) {
  return title ? title + " " + name : name;
}
```
---
### 🔹 Default Parameters
> A default value makes the parameter optional and TypeScript infers its type from the default.
```ts
function createUser(name: string, role = "user") {}
```
---
### 🔹 Rest Parameters
```ts
function sum(...nums: number[]): number {
  return nums.reduce((t, n) => t + n, 0);
}
```
---
### 🔹 void Return Type
> void means the function does not return a useful value.
```ts
function logMessage(msg: string): void {
  console.log(msg);
}
```
---
### 🔹 never Return Type
> never means the function never finishes normally: it always throws an error or runs forever.
```ts
function fail(message: string): never {
  throw new Error(message);
}
```
---
### 🔹 Function Types ⭐
> A function type describes the shape of a function: its parameter types and return type. It is used for callbacks and props.
```ts
type MathOp = (a: number, b: number) => number;
const subtract: MathOp = (a, b) => a - b; // a, b inferred as number

type ButtonProps = { onClick: () => void; onChange: (value: string) => void };
```
---
### 🔹 Function Overloads
> Overloads let one function have multiple call signatures with different parameter and return types. The last implementation must handle all cases.
```ts
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  return typeof value === "number" ? value.toFixed(2) : value.trim();
}
```
---
### 🔹 Typing this in Functions
> We can declare the type of this as a fake first parameter. It is removed when compiled.
```ts
function showName(this: { name: string }) {
  console.log(this.name);
}
```
---
### 🔹 Async Functions
> An async function always returns a Promise, so its return type is Promise<T>.
```ts
async function getUser(id: number): Promise<User> {
  const res = await fetch("/api/users/" + id);
  return res.json();
}
```
---
### 🎯 Interview Questions
- How do you type a function's parameters and return value? → Add a type after each parameter and after the parameter list: function add(a: number, b: number): number.
- Difference between optional and default parameters? → Optional (?) can be undefined inside the function; a default parameter is also optional but gets a fallback value and its type is inferred from it.
- Difference between void and never return types? → void returns nothing useful but finishes; never never finishes normally (throws or loops forever).
- How do you type a callback function in props? → With a function type, e.g. onChange: (value: string) => void.
- What are function overloads? → Several call signatures for one function, followed by a single implementation that handles all of them.
- What is the return type of an async function? → Promise<T>, where T is the resolved value type.
### ✍️ Practice Task
- Write a typed calculate(a, b, op) where op is "add" | "sub" | "mul".
- Write a typed onSearch callback prop for a SearchBox component.
