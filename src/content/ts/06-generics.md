## Generics ⭐
Generics let us write one function, class or type that works with many different types, while TypeScript still remembers the exact type that was used.
---
### 🔹 Generic ⭐
> A generic is a type parameter (like <T>) that acts as a placeholder for a type. The real type is decided when the function or type is used, so we get reusable code without losing type safety.
```ts
// ❌ Without generics: we lose the type (any)
function firstAny(arr: any[]): any { return arr[0]; }

// ✅ With generics: the type is kept
function first<T>(arr: T[]): T {
  return arr[0];
}
const n = first([1, 2, 3]); // number
const s = first(["a", "b"]); // string
```
---
### 🔹 Type Argument Inference
> Usually we don't pass the type manually. TypeScript infers T from the arguments. We can still pass it explicitly if needed.
```ts
first<string>(["x"]); // explicit
```
---
### 🔹 Multiple Type Parameters
```ts
function pair<K, V>(key: K, value: V): [K, V] {
  return [key, value];
}
pair("age", 25); // [string, number]
```
---
### 🔹 Generic Constraints (extends) ⭐
> A constraint limits what types T can be, using extends. This lets us safely use properties of T.
```ts
function getLength<T extends { length: number }>(item: T) {
  return item.length;
}
getLength("hello"); // ✅
getLength([1, 2]); // ✅
getLength(10); // ❌ number has no length
```
---
### 🔹 keyof Constraint
> K extends keyof T makes sure the key really exists on the object, and T[K] gives the correct value type.
```ts
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { name: "A", age: 30 };
getProp(user, "name"); // string
getProp(user, "email"); // ❌ Error
```
---
### 🔹 Generic Interfaces & Types
> Types and interfaces can also take type parameters. This is very common for API responses.
```ts
type ApiResponse<T> = {
  data: T;
  status: number;
  error?: string;
};

type Product = { id: number; title: string };
const res: ApiResponse<Product[]> = { data: [], status: 200 };
```
---
### 🔹 Default Type Parameters
> A type parameter can have a default type, used when no type is given.
```ts
type Box<T = string> = { value: T };
const b: Box = { value: "hi" }; // T = string
```
---
### 🔹 Generic Classes
```ts
class Stack<T> {
  private items: T[] = [];
  push(item: T) { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
}
const s = new Stack<number>();
s.push(1);
s.push("a"); // ❌ Error
```
---
### 🔹 Generics in Real Code
- useState<User | null>(null)
- Promise<Product[]>
- Array<string> (same as string[])
- axios.get<User[]>("/users")
- Generic React components: List<T>, Select<T>
---
### 🎯 Interview Questions
- What are generics and why do we need them? → Type parameters like <T> that make functions, classes and types reusable for many types while keeping full type safety.
- Difference between using any and using a generic? → any throws away the type; a generic remembers the exact type that was passed in, so the output stays typed.
- What is a generic constraint? → T extends SomeType limits which types T can be, so you can safely use their properties.
- How do you safely get a property from an object with generics? → function getProp<T, K extends keyof T>(obj: T, key: K): T[K]
- Write a generic ApiResponse<T> type. → type ApiResponse<T> = { data: T; status: number; error?: string }
- What is a default type parameter? → A fallback type used when none is provided, like type Box<T = string>.
### ✍️ Practice Task
- Write a generic function last<T>(arr: T[]): T | undefined.
- Write a generic Queue<T> class with enqueue and dequeue.
