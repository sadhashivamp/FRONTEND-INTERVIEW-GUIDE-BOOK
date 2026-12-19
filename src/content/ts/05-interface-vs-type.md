## Interface vs Type ⭐
Both interface and type are used to describe the shape of data in TypeScript. They are very similar, but each has a few things only it can do. This is one of the most asked TypeScript interview questions.
---
### 🔹 Interface
> An interface defines the structure (shape) of an object: which properties and methods it must have and their types. It can be extended and implemented by classes.
```ts
interface User {
  id: number;
  name: string;
  email?: string; // optional
  readonly createdAt: Date; // cannot be changed
  greet(): string; // method
}
```
---
### 🔹 Type Alias
> A type alias gives a name to any type: object shapes, primitives, unions, intersections, tuples and functions.
```ts
type ID = string | number; // union
type Point = { x: number; y: number }; // object
type Pair = [string, number]; // tuple
type Handler = (e: Event) => void; // function
```
---
### 🔹 Extending
> Interfaces use extends. Types use intersection (&). Both give the same result for objects.
```ts
interface Animal { name: string }
interface Dog extends Animal { breed: string }

type AnimalT = { name: string };
type DogT = AnimalT & { breed: string };
```
---
### 🔹 Declaration Merging (only interface)
> If two interfaces have the same name, TypeScript merges them into one. Types with the same name give an error. This is used to extend library types (like Window).
```ts
interface Settings { theme: string }
interface Settings { lang: string }
// Settings = { theme: string; lang: string }

type Config = { a: string };
type Config = { b: string }; // ❌ Duplicate identifier
```
---
### 🔹 Only type Can Do
> Unions, primitive aliases, tuples, mapped types and conditional types can only be written with type.
```ts
type Status = "loading" | "success" | "error";
type Nullable<T> = T | null;
```
---
### ⚖️ interface vs type
| Feature | interface | type |
| Object shape | ✅ | ✅ |
| Extend | extends | & (intersection) |
| Declaration merging | ✅ | ❌ |
| Union / primitive / tuple | ❌ | ✅ |
| Mapped & conditional types | ❌ | ✅ |
| implements in class | ✅ | ✅ (object types) |
| Error messages | Often clearer | Can be longer |
---
### 🔹 Which One to Use?
> A common rule: use interface for object shapes and public APIs (like component props or class contracts), and use type for unions, tuples, functions and complex/derived types. Most important: be consistent in the project.
---
### 🔹 Optional & Readonly Properties
> ? makes a property optional. readonly stops a property from being changed after the object is created.
---
### 🎯 Interview Questions
- What is the difference between interface and type? ⭐ → Both describe object shapes. interface supports extends and declaration merging; type can also describe unions, primitives, tuples, and mapped/conditional types, but can't be re-declared.
- What is declaration merging? → Two interfaces with the same name are merged into one; used to extend library types like Window.
- Can a class implement a type alias? → Yes, if the type describes an object shape (not a union).
- How do you extend an interface? How do you extend a type? → interface B extends A { }; type B = A & { }.
- Which one would you use for React props and why? → Usually interface or type consistently; many teams use type for props because it also handles unions, others prefer interface for object shapes. Consistency matters most.
### ✍️ Practice Task
- Create a Product interface and extend it into DigitalProduct.
- Create a type Status = "idle" | "loading" | "done" and use it in a function.
