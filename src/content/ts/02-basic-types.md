## Basic Types
These are the building-block types in TypeScript. Every other type is made by combining them.
---
### 🔹 Type Annotation
> A type annotation is when we write the type after a variable, parameter or return value using a colon, to tell TypeScript exactly what type it should hold.
```ts
let username: string = "Chinna";
let age: number = 28;
let isActive: boolean = true;
```
---
### 🔹 Primitive Types
> TypeScript has the same primitive types as JavaScript: string, number, boolean, null, undefined, bigint and symbol. Use lowercase names (string, not String).
---
### 🔹 Arrays
> An array type says what type of items the array holds. There are two ways to write it.
```ts
let scores: number[] = [90, 80];
let names: Array<string> = ["A", "B"];
let mixed: (string | number)[] = [1, "two"];
```
---
### 🔹 Tuples
> A tuple is an array with a fixed length and a fixed type at each position.
```ts
let user: [string, number] = ["Chinna", 28];
const [count, setCount] = useState(0); // useState returns a tuple
```
---
### 🔹 Object Types
> An object type describes the properties of an object and their types. ? marks optional properties.
```ts
let product: { id: number; title: string; discount?: number } = {
  id: 1,
  title: "Shoes",
};
```
---
### 🔹 any ⚠️
> any switches off type checking for a value. TypeScript allows any operation on it, so bugs can slip through. Avoid it.
```ts
let data: any = "hello";
data.foo.bar(); // no error at compile time → crashes at runtime
```
---
### 🔹 unknown ⭐
> unknown is the safe version of any. We can assign anything to it, but we must check (narrow) its type before using it.
```ts
let input: unknown = "hello";
input.toUpperCase(); // ❌ Error
if (typeof input === "string") input.toUpperCase(); // ✅
```
---
### 🔹 void
> void is used as the return type of functions that don't return a value.
---
### 🔹 never
> never represents values that never occur: a function that always throws, or a case that should be impossible.
---
### 🔹 null & undefined
> With strictNullChecks on, null and undefined are not allowed in other types unless we add them with a union.
```ts
let name: string = null; // ❌ Error (strict mode)
let name2: string | null = null; // ✅
```
---
### 🔹 Enums
> An enum is a named set of constant values. Numeric enums start from 0 by default. Enums exist at runtime as real JavaScript objects.
```ts
enum Direction { Up, Down } // Up = 0, Down = 1
enum Status { Active = "ACTIVE", Blocked = "BLOCKED" }
let s: Status = Status.Active;

// Modern alternative (no runtime code):
type StatusType = "ACTIVE" | "BLOCKED";
```
- Numeric enums have a reverse mapping: Direction[0] gives "Up". String enums don't.
- const enum is inlined at compile time (no object in the output), but it doesn't work with isolatedModules tools like Vite, so string unions are usually preferred.
---
### ⚖️ any vs unknown vs never ⭐
| | any | unknown | never |
| Can assign anything to it | ✅ | ✅ | ❌ |
| Can use without checking | ✅ (unsafe) | ❌ | — |
| Meaning | Turn off types | Not known yet | Impossible value |
---
### 🎯 Interview Questions
- What are the basic types in TypeScript? → string, number, boolean, null, undefined, bigint, symbol, plus arrays, tuples, object types, any, unknown, void, never and enums.
- Difference between any and unknown? ⭐ → Both accept any value, but any lets you use it without checks (unsafe) while unknown forces you to narrow the type first (safe).
- What is a tuple? → An array with a fixed length and a fixed type at each position, like [string, number].
- What are enums? Enum vs string literal union? → Named constant sets that exist at runtime; a string literal union ("A" | "B") has no runtime code and is usually preferred.
- What is the difference between void and never? → void: the function finishes but returns nothing useful; never: it never finishes normally (throws or loops forever).
- What is strictNullChecks? → An option that stops null and undefined from being assigned to other types unless you include them in a union.
### ✍️ Practice Task
- Create typed variables for a Product: id, title, price, tags (array), rating tuple [number, number].
- Write a function that takes unknown and safely returns its length if it is a string or array.
