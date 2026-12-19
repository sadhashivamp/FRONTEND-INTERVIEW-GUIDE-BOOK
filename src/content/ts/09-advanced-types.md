## Advanced Types
Advanced types let us create new types from existing types, so we write less repeated code and types stay in sync automatically.
---
### 🔹 keyof
> keyof takes an object type and returns a union of its property names.
```ts
type User = { id: number; name: string; email: string };
type UserKey = keyof User; // "id" | "name" | "email"

function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
```
---
### 🔹 typeof (Type Query)
> In a type position, typeof gets the TypeScript type of an existing JavaScript value.
```ts
const config = { apiUrl: "/api", retries: 3 };
type Config = typeof config; // { apiUrl: string; retries: number }
```
---
### 🔹 Indexed Access Types
> T[K] gets the type of a specific property from another type.
```ts
type UserName = User["name"]; // string
type Item = Product[][number]; // element type of an array
```
---
### 🔹 Mapped Types ⭐
> A mapped type creates a new type by looping over the keys of another type with [K in keyof T]. Utility types like Partial and Readonly are built this way.
```ts
type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
type Flags<T> = { [K in keyof T]: boolean };
```
---
### 🔹 Conditional Types ⭐
> A conditional type chooses a type based on a condition, like a ternary: T extends U ? X : Y.
```ts
type IsString<T> = T extends string ? "yes" : "no";
type A = IsString<"hi">; // "yes"
type B = IsString<5>; // "no"
```
---
### 🔹 infer
> infer is used inside a conditional type to capture (extract) a type from another type.
```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
type R = MyReturnType<() => number>; // number

type ElementType<T> = T extends (infer E)[] ? E : T;
```
---
### 🔹 Template Literal Types
> Template literal types build new string literal types by combining other string types.
```ts
type Size = "sm" | "lg";
type Color = "red" | "blue";
type ClassName = `${Size}-${Color}`; // "sm-red" | "sm-blue" | "lg-red" | "lg-blue"
```
---
### 🔹 Discriminated Unions ⭐
> A discriminated union is a union of object types that all share a common literal property (like type or status). Checking that property lets TypeScript narrow to the exact object type.
```ts
type ApiState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function render(state: ApiState) {
  switch (state.status) {
    case "success": return state.data.length; // data available here
    case "error": return state.message;
    default: return "Loading...";
  }
}
```
---
### 🔹 Exhaustive Check with never
> Assigning to never in the default case makes TypeScript show an error if a new union member is added but not handled.
```ts
default: {
  const _exhaustive: never = state;
  return _exhaustive;
}
```
---
### 🔹 as const
> as const makes values readonly and keeps exact literal types. It is useful to create union types from arrays.
```ts
const ROLES = ["admin", "user", "guest"] as const;
type Role = (typeof ROLES)[number]; // "admin" | "user" | "guest"
```
---
### 🔹 satisfies 🆕
> satisfies checks that a value matches a type but keeps the more specific inferred type of the value.
```ts
type Theme = Record<string, string>;
const colors = { primary: "#000", secondary: "#fff" } satisfies Theme;
colors.primary; // ✅ TS knows this key exists
```
---
### 🔹 Index Signatures
> An index signature describes objects with unknown keys but a known value type.
```ts
type Scores = { [studentName: string]: number };
```
---
### 🎯 Interview Questions
- What do keyof and typeof do in types? → keyof gives a union of an object type's keys; typeof (in a type position) gets the type of an existing value.
- What is a mapped type? Write your own Partial. → A type that loops over keys with [K in keyof T]; type MyPartial<T> = { [K in keyof T]?: T[K] }
- What is a conditional type? What is infer used for? → T extends U ? X : Y picks a type based on a condition; infer captures a type inside that condition, like a function's return type.
- What is a discriminated union? Why is it useful? → A union of objects sharing a literal field; checking that field narrows to the exact shape, which is perfect for API and reducer states.
- How do you make an exhaustive switch check? → Assign the value to a never variable in the default case; adding an unhandled member causes a compile error.
- Difference between as const and satisfies? → as const freezes values into readonly literal types; satisfies checks a value against a type while keeping its own specific inferred type.
### ✍️ Practice Task
- Write MyPick<T, K> and MyOmit<T, K> using mapped types.
- Model an API state (loading / success / error) with a discriminated union.
