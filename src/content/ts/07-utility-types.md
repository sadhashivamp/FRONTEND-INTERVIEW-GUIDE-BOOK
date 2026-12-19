## Utility Types ⭐
Utility types are built-in generic types that transform existing types. They save us from writing the same type again with small changes.
---
### 🧪 Example Type Used Below
```ts
type User = { id: number; name: string; email: string; age?: number };
```
---
### 🔹 Partial<T>
> Partial makes all properties of a type optional. Useful for update forms and patch APIs.
```ts
function updateUser(id: number, changes: Partial<User>) {}
updateUser(1, { name: "New" }); // ✅ only some fields
```
---
### 🔹 Required<T>
> Required makes all properties of a type required (removes ?).
```ts
type FullUser = Required<User>; // age is now required
```
---
### 🔹 Readonly<T>
> Readonly makes all properties read-only, so they cannot be changed after creation.
```ts
const u: Readonly<User> = { id: 1, name: "A", email: "a@x.com" };
u.name = "B"; // ❌ Error
```
---
### 🔹 Pick<T, K>
> Pick creates a new type by selecting only some properties from a type.
```ts
type UserPreview = Pick<User, "id" | "name">; // { id; name }
```
---
### 🔹 Omit<T, K>
> Omit creates a new type by removing some properties from a type.
```ts
type NewUser = Omit<User, "id">; // everything except id
```
---
### 🔹 Record<K, V>
> Record creates an object type with keys of type K and values of type V.
```ts
type Role = "admin" | "user";
const permissions: Record<Role, string[]> = {
  admin: ["read", "write"],
  user: ["read"],
};
```
---
### 🔹 Exclude<T, U> & Extract<T, U>
> Exclude removes members from a union that match U. Extract keeps only the members that match U.
```ts
type Status = "idle" | "loading" | "success" | "error";
type Done = Exclude<Status, "idle" | "loading">; // "success" | "error"
type Busy = Extract<Status, "loading" | "idle">; // "idle" | "loading"
```
---
### 🔹 NonNullable<T>
> NonNullable removes null and undefined from a type.
```ts
type Name = NonNullable<string | null | undefined>; // string
```
---
### 🔹 ReturnType<T> & Parameters<T>
> ReturnType gets the return type of a function type. Parameters gets the parameter types as a tuple.
```ts
function createUser(name: string, age: number) { return { name, age }; }
type Created = ReturnType<typeof createUser>; // { name: string; age: number }
type Args = Parameters<typeof createUser>; // [string, number]
```
---
### 🔹 Awaited<T>
> Awaited gets the value type inside a Promise (it unwraps the promise).
```ts
type Data = Awaited<Promise<string[]>>; // string[]
```
---
### 🔹 String Utility Types
> Uppercase, Lowercase, Capitalize and Uncapitalize transform string literal types.
```ts
type A = Uppercase<"hello">; // "HELLO"
type B = Capitalize<"click">; // "Click"
```
---
### 🔹 How Utility Types Are Built (Interview Favorite) ⭐
```ts
type MyPartial<T> = { [K in keyof T]?: T[K] };
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
type MyOmit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
type MyRecord<K extends keyof any, V> = { [P in K]: V };
```
---
### ⚖️ Common Utility Types at a Glance
| Utility | What it does |
| Partial<T> | All properties optional |
| Required<T> | All properties required |
| Readonly<T> | All properties read-only |
| Pick<T, K> | Keep only keys K |
| Omit<T, K> | Remove keys K |
| Record<K, V> | Object with keys K and values V |
| Exclude<T, U> | Remove union members |
| Extract<T, U> | Keep union members |
| ReturnType<F> | Return type of a function |
---
### 🎯 Interview Questions
- What are utility types? Name at least 6. → Built-in generic types that transform other types: Partial, Required, Readonly, Pick, Omit, Record, Exclude, Extract, NonNullable, ReturnType, Parameters, Awaited.
- Difference between Pick and Omit? → Pick keeps only the listed keys; Omit keeps everything except the listed keys.
- Difference between Partial and Required? → Partial makes all properties optional; Required makes all properties required.
- When do you use Record? → To type an object map with known key and value types, like Record<Role, string[]>.
- Difference between Exclude and Omit? → Exclude works on union types; Omit works on object types (removes properties).
- How do you get a function's return type? → ReturnType<typeof fn>
- Implement Partial / Pick yourself. → type MyPartial<T> = { [K in keyof T]?: T[K] }; type MyPick<T, K extends keyof T> = { [P in K]: T[P] }
### ✍️ Practice Task
- For a Product type, create: ProductCard (Pick), CreateProduct (Omit id), UpdateProduct (Partial).
- Write MyReadonly<T> from scratch.
