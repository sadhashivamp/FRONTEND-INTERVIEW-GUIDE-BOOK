## ES6+ Features
ES6 (2015) and later versions added modern syntax that makes JavaScript shorter and safer. These features are used everywhere in React code, so interviewers expect you to read and write them fluently.
---
### 🔹 Template Literals 🆕
> Template literals are strings written with backticks. They support ${} for embedding expressions and can span multiple lines.
```js
const name = "Chinna";
const role = "Frontend Engineer";
const msg = `Hi, I'm ${name}, a ${role}.`;

const html = `
  <div>
    <h1>${name.toUpperCase()}</h1>
  </div>
`;
```
---
### 🔹 Array Destructuring 🆕 ⭐
> Array destructuring unpacks values from an array into separate variables based on position. We can skip items, set default values and swap variables.
```js
const [first, second] = [10, 20]; // 10, 20
const [, , third] = [1, 2, 3]; // skip → 3
const [a = 5, b = 7] = [1]; // defaults → a = 1, b = 7

let x = 1, y = 2;
[x, y] = [y, x]; // swap → x = 2, y = 1

const [count, setCount] = useState(0); // React uses this!
```
---
### 🔹 Object Destructuring 🆕 ⭐
> Object destructuring unpacks properties from an object into variables by name. We can rename, set defaults and destructure nested objects or function parameters.
```js
const user = { name: "A", age: 25, address: { city: "Hyderabad" } };

const { name, age } = user;
const { name: userName } = user; // rename
const { role = "Dev" } = user; // default value
const { address: { city } } = user; // nested → "Hyderabad"

function greet({ name, age }) { // in parameters (React props!)
  return `${name} is ${age}`;
}
```
---
### 🔹 Spread Operator (...) 🆕 ⭐
> The spread operator expands an array, string or object into individual elements. It is used to copy, merge and pass values without changing the original.
```js
const a = [1, 2];
const b = [...a, 3, 4]; // [1, 2, 3, 4]
const copy = [...a]; // shallow copy

const user = { name: "A" };
const updated = { ...user, age: 25 }; // { name: "A", age: 25 }

Math.max(...[4, 9, 2]); // 9
[..."hi"]; // ["h", "i"]
```
---
### 🔹 Rest Operator (...) 🆕
> The rest operator collects the remaining items into an array or object. It looks the same as spread, but it is used on the left side (in destructuring or parameters).
```js
const [head, ...tail] = [1, 2, 3, 4]; // head = 1, tail = [2, 3, 4]
const { password, ...safeUser } = { id: 1, name: "A", password: "x" };
// safeUser = { id: 1, name: "A" }

function sum(...nums) {
  return nums.reduce((t, n) => t + n, 0);
}
```
---
### ⚖️ Spread vs Rest
| Spread | Rest |
| Expands values out | Collects values in |
| Used in calls, arrays, objects | Used in parameters, destructuring |
| [...arr], { ...obj } | (...args), [a, ...rest] |
---
### 🔹 Shorthand Properties & Methods 🆕
> When a variable name matches the property name, we can write it once. Methods can also be written without the function keyword.
```js
const name = "A";
const age = 25;
const user = {
  name, // same as name: name
  age,
  greet() { // same as greet: function () {}
    return "Hi";
  },
};
```
---
### 🔹 Computed Property Names 🆕
> Square brackets let us use an expression or variable as an object key.
```js
const field = "email";
const form = { [field]: "a@b.com" }; // { email: "a@b.com" }

// common in React forms
setForm({ ...form, [e.target.name]: e.target.value });
```
---
### 🔹 ES Modules (import / export) 🆕 ⭐
> ES Modules let us split code into files. A file can have many named exports but only one default export. Modules run in strict mode and have their own scope.
```js
// math.js
export const add = (a, b) => a + b; // named export
export const PI = 3.14;
export default function multiply(a, b) { // default export
  return a * b;
}

// app.js
import multiply, { add, PI } from "./math.js";
import * as math from "./math.js"; // everything as an object
import { add as sum } from "./math.js"; // rename
```
---
### ⚖️ Named Export vs Default Export
| Named Export | Default Export |
| Many per file | Only one per file |
| Import with the same name in { } | Import with any name, no { } |
| import { add } from "./math" | import multiply from "./math" |
---
### ⚖️ CommonJS vs ES Modules
| CommonJS (Node, older) | ES Modules (modern) |
| require() / module.exports | import / export |
| Loaded synchronously at runtime | Static, analysed before running |
| Can require conditionally anywhere | Imports at top (or dynamic import()) |
| No tree shaking | Supports tree shaking |
---
### 🔹 Dynamic Import 🆕
> import() loads a module only when it is needed and returns a promise. It is used for code splitting and lazy loading (React.lazy uses it).
```js
button.addEventListener("click", async () => {
  const { openChart } = await import("./chart.js");
  openChart();
});

const Dashboard = React.lazy(() => import("./Dashboard"));
```
---
### 🔹 Other Useful Modern Additions
- Array.prototype.at() → arr.at(-1) gets the last item
- Object.fromEntries() → turns [key, value] pairs back into an object
- Array.prototype.toSorted() / toReversed() → sort or reverse without changing the original
- structuredClone() → deep copy (see the Shallow & Deep Copy topic)
- Optional chaining ?. and nullish coalescing ?? (see the Operators topic)
---
### 🎯 Interview Questions
- What is the difference between spread and rest? → Spread expands values out; rest collects remaining values into an array/object.
- How do you swap two variables without a temp variable? → [a, b] = [b, a]
- How do you remove one property from an object without mutating it? → const { password, ...rest } = user
- What is the difference between named and default exports? → Many named exports per file imported with { }; only one default export, imported with any name.
- What is dynamic import and where is it used? → import() loads a module on demand and returns a promise; used for code splitting and React.lazy.
- What does [...new Set(arr)] do? → Removes duplicates from an array.
- Difference between CommonJS and ES Modules? → require/module.exports and runtime loading vs static import/export with tree shaking.
### ✍️ Practice Task
- Destructure name, city (nested) and a default role from a user object in one line.
- Merge two objects where the second one overrides the first.
- Split a utils file into named and default exports and import them in another file.
