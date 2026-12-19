## Union, Intersection & Type Narrowing
Unions let a value be one of several types. Narrowing is how we safely find out which exact type we have before using it.
---
### 🔹 Type Inference
> Type inference means TypeScript automatically figures out the type from the value, so we don't always need to write types.
```ts
let count = 10; // number
const name = "Chinna"; // "Chinna" (literal, because const)
const nums = [1, 2, 3]; // number[]
```
---
### 🔹 Union Type ( | ) ⭐
> A union type means a value can be one of several types. We can only use members that are common to all types until we narrow it.
```ts
let id: string | number;
id = 101; // ✅
id = "A101"; // ✅
id = true; // ❌
```
---
### 🔹 Literal Types
> A literal type allows only exact values. Combined with unions, they create a fixed set of allowed values.
```ts
type Size = "sm" | "md" | "lg";
let btn: Size = "md";
btn = "xl"; // ❌
```
---
### 🔹 Intersection Type ( & )
> An intersection type combines multiple types into one. The value must have all properties of all types.
```ts
type Person = { name: string };
type Employee = { empId: number };
type Staff = Person & Employee;
const s: Staff = { name: "A", empId: 1 }; // needs both
```
---
### 🔹 Type Narrowing ⭐
> Type narrowing is the process of refining a wider type (like a union) to a more specific type inside a block, using runtime checks. TypeScript understands these checks automatically.
---
### 🔹 typeof Narrowing
```ts
function format(value: string | number) {
  if (typeof value === "string") {
    return value.toUpperCase(); // string here
  }
  return value.toFixed(2); // number here
}
```
---
### 🔹 Truthiness & Equality Narrowing
```ts
function greet(name?: string | null) {
  if (name) return "Hi " + name; // string here
  return "Hi Guest";
}
```
---
### 🔹 in Narrowing
> The in operator checks if a property exists, which narrows between object types.
```ts
type Cat = { meow: () => void };
type Dog = { bark: () => void };
function speak(pet: Cat | Dog) {
  if ("bark" in pet) pet.bark();
  else pet.meow();
}
```
---
### 🔹 instanceof Narrowing
```ts
function showDate(d: Date | string) {
  if (d instanceof Date) return d.toISOString();
  return d;
}
```
---
### 🔹 Custom Type Guard (is) ⭐
> A custom type guard is a function that returns value is Type. When it returns true, TypeScript narrows the value to that type.
```ts
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet;
}
if (isFish(pet)) pet.swim();
```
---
### 🔹 Discriminated Union Narrowing
> When each type in a union has a common literal field (like kind), checking that field narrows to the exact type.
```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function area(s: Shape) {
  return s.kind === "circle" ? Math.PI * s.radius ** 2 : s.side ** 2;
}
```
---
### 🔹 Type Assertion (as)
> A type assertion tells TypeScript to treat a value as a specific type. It does not check at runtime, so use it only when you are sure.
```ts
const input = document.getElementById("email") as HTMLInputElement;
input.value;
```
---
### 🔹 Optional Chaining & Non-null Assertion (!)
> ?. safely reads a property that might be null or undefined and gives undefined instead of crashing. ! tells TypeScript "this is definitely not null"; it removes the error but adds no runtime check, so use it only when you are sure.
```ts
type User = { profile?: { city?: string } };
const city = user.profile?.city ?? "Unknown"; // safe

const root = document.getElementById("root")!; // you promise it exists
```
---
### 🔹 Assertion Functions (asserts)
> An assertion function throws if a condition is false. Its return type asserts value is Type (or asserts condition) tells TypeScript the type is narrowed for the rest of the scope.
```ts
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== "string") throw new Error("Not a string");
}

function shout(input: unknown) {
  assertIsString(input);
  return input.toUpperCase(); // ✅ input is string from here
}
```
---
### 🎯 Interview Questions
- What is the difference between union and intersection types? → A union (A | B) is A or B; an intersection (A & B) must have everything from A and B.
- What is type narrowing? Name the ways to narrow. → Refining a wide type to a specific one inside a block, using typeof, truthiness/equality checks, in, instanceof, custom type guards and discriminated unions.
- What is a custom type guard? → A function whose return type is value is Type; when it returns true, TypeScript narrows the value to that type.
- What is a discriminated union? → A union of object types that share a literal field (like kind) used to tell them apart.
- Difference between type assertion and type narrowing? → Narrowing proves the type with a runtime check; an assertion (as) just tells the compiler to trust you, with no runtime check.
- What is type inference? → TypeScript working out a type automatically from the assigned value.
- Difference between ?. and !? → ?. checks for null/undefined at runtime and returns undefined; ! only silences the compiler and adds no check.
- What is an assertion function? → A function with an asserts value is Type return type that throws when the check fails, narrowing the type after the call.
### ✍️ Practice Task
- Write a function that accepts string | string[] and always returns string[].
- Write an isProduct(value: unknown): value is Product type guard.
