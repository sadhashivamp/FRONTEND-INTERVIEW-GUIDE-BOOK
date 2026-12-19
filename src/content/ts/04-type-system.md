## How the Type System Works
TypeScript checks types by their shape, not by their name. Knowing a few rules about how it compares types explains most "why is this an error?" moments, and these rules come up often in interviews.
---
### 🔹 Structural Typing (Duck Typing) ⭐
> TypeScript uses structural typing: two types are compatible if they have the same shape (properties and types), even if they have different names. If it looks like a duck and quacks like a duck, it is a duck.
```ts
type Point = { x: number; y: number };
type Coordinates = { x: number; y: number };

const a: Point = { x: 1, y: 2 };
const b: Coordinates = a; // ✅ same shape, different names

function printPoint(p: Point) {}
const user = { x: 5, y: 10, name: "extra" };
printPoint(user); // ✅ has at least x and y
```
---
### 🔹 Excess Property Checks ⭐
> When you pass an object literal directly, TypeScript is stricter: it reports properties that the type doesn't declare, because they are probably typos. The same object stored in a variable first is allowed (structural typing).
```ts
type Options = { width: number; height?: number };

const ok: Options = { width: 100 };
const typo: Options = { width: 100, heigth: 50 }; // ❌ 'heigth' does not exist

const raw = { width: 100, heigth: 50 };
const fromVar: Options = raw; // ✅ no excess check for variables
```
---
### 🔹 Type Space vs Value Space
> Some names exist only as types (type, interface) and disappear after compilation; others exist only as values (const, function). Classes and enums exist in both. This is why you need typeof to turn a value into a type.
```ts
type User = { name: string }; // type only
const user = { name: "A" }; // value only

type UserFromValue = typeof user; // value → type
class Car {} // both: Car is a type and a value
```
---
### 🔹 object vs {} vs Object
> object means any non-primitive (objects, arrays, functions). {} means any value except null and undefined, so even a string fits. Object (capital O) is the JavaScript Object type and behaves like {}; avoid it.
```ts
let a: object = { x: 1 }; // ✅
a = "text"; // ❌ primitives not allowed

let b: {} = "text"; // ✅ anything except null/undefined
b = null; // ❌

// For "any object with string keys" prefer:
let c: Record<string, unknown> = { x: 1 };
```
---
### 🔹 Literal Widening & const
> let infers a wide type (string), while const infers the exact literal ("admin"), because a const can never change. Object properties are widened too, unless you use as const.
```ts
let role1 = "admin"; // string
const role2 = "admin"; // "admin"

const config = { mode: "dark" }; // { mode: string }
const fixed = { mode: "dark" } as const; // { readonly mode: "dark" }
```
---
### 🔹 Readonly Arrays & Tuples
> readonly string[] (or ReadonlyArray<string>) blocks push, pop, splice and index assignment, which is useful for props and shared data.
```ts
function printAll(names: readonly string[]) {
  names.push("x"); // ❌ Property 'push' does not exist
  return names.join(", ");
}
const point: readonly [number, number] = [1, 2];
```
---
### 🔹 Typing Errors in catch ⭐
> With strict mode (useUnknownInCatchVariables), the error in catch has type unknown, because anything can be thrown. Narrow it before reading .message.
```ts
try {
  JSON.parse("{ bad");
} catch (error) {
  // error: unknown
  if (error instanceof Error) {
    console.log(error.message); // ✅ narrowed to Error
  } else {
    console.log(String(error));
  }
}
```
---
### 🔹 Strict Flags Explained
> "strict": true turns on a family of checks. These are the ones interviewers ask about.
| Flag | What it does |
| noImplicitAny | Error when a type can't be inferred and would silently be any |
| strictNullChecks | null and undefined must be handled explicitly |
| strictFunctionTypes | Checks function parameter types safely when assigning functions |
| strictPropertyInitialization | Class properties must be set in the constructor |
| useUnknownInCatchVariables | catch (e) gives e the type unknown instead of any |
| noUncheckedIndexedAccess (optional) | arr[i] and obj[key] include undefined |
---
### 🔹 Type Compatibility of Functions
> A function with fewer parameters can be used where more are expected, because extra arguments are simply ignored. This is why array.forEach((item) => ...) works even though forEach passes three arguments.
```ts
type Handler = (value: string, index: number) => void;
const log: Handler = (value) => console.log(value); // ✅ fewer params OK
```
---
### 🎯 Interview Questions
- What is structural typing? → Types are compatible when their shapes match, regardless of their names.
- What is an excess property check? → An extra check on object literals that reports properties the target type doesn't declare, to catch typos.
- Difference between object, {} and Object? → object is any non-primitive; {} is any value except null/undefined; Object behaves like {} and should be avoided.
- What is the type of the error in a catch block? → unknown in strict mode; narrow it with instanceof Error before using it.
- Why does const name = "A" have type "A" but let has type string? → const can't change, so TypeScript keeps the exact literal; let can be reassigned, so it widens.
- What does noImplicitAny do? → Reports an error wherever TypeScript would silently fall back to any.
### ✍️ Practice Task
- Create two types with different names but the same shape and assign one to the other.
- Trigger an excess property error, then fix it in two different ways.
- Write a safe getErrorMessage(error: unknown): string helper.
