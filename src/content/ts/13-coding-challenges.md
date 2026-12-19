## TypeScript Coding Challenges
Type-level and typed-function challenges asked in TypeScript rounds. Read the task, write your own solution, then tap Show answer to compare. Every solution here compiles with strict mode.
---
### ❓ 1. Typed groupBy ⭐
```ts
// Write groupBy<T, K extends keyof T>(items, key)
// that returns an object of arrays grouped by item[key].
const people = [{ name: "A", dept: "UI" }, { name: "B", dept: "API" }];
groupBy(people, "dept"); // { UI: [...], API: [...] }
```
```ts
function groupBy<T, K extends keyof T>(items: T[], key: K): Record<string, T[]> {
  return items.reduce((acc, item) => {
    const group = String(item[key]);
    (acc[group] ||= []).push(item);
    return acc;
  }, {} as Record<string, T[]>);
}
```
> K extends keyof T makes sure the key exists on the items, and the return type keeps the original item type T in each group.
---
### ❓ 2. Typed debounce
```ts
// Write debounce so the returned function accepts exactly
// the same arguments as the original function.
const save = debounce((id: number, title: string) => {}, 300);
save(1, "x"); // ✅
save("1"); // ❌ should be a type error
```
```ts
function debounce<Args extends unknown[]>(fn: (...args: Args) => void, delay: number) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: Args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
```
> Capturing the parameter list as a generic tuple Args lets the wrapper reuse the exact argument types. ReturnType<typeof setTimeout> works in both browser and Node.
---
### ❓ 3. DeepPartial ⭐
```ts
// Write DeepPartial<T>: like Partial, but nested objects
// become optional all the way down.
type Settings = { theme: { color: string; size: number }; lang: string };
const patch: DeepPartial<Settings> = { theme: { color: "red" } }; // ✅
```
```ts
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
```
> A mapped type makes each key optional, and the conditional type recurses into any property that is itself an object.
---
### ❓ 4. DeepReadonly
```ts
// Write DeepReadonly<T> so no nested property can be changed.
type Config = { api: { url: string } };
declare const cfg: DeepReadonly<Config>;
cfg.api.url = "x"; // ❌ should be an error
```
```ts
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};
```
> The same pattern as DeepPartial, using the readonly modifier instead of ?.
---
### ❓ 5. Mutable (remove readonly)
```ts
// Write Mutable<T> that removes readonly from every property.
type Frozen = { readonly id: number; readonly name: string };
type Editable = Mutable<Frozen>; // { id: number; name: string }
```
```ts
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
```
> The -readonly modifier removes readonly in a mapped type. In the same way, -? removes optional (that is how Required is built).
---
### ❓ 6. Getters from a Type
```ts
// Turn { name: string; age: number } into
// { getName: () => string; getAge: () => number }
```
```ts
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};
type UserGetters = Getters<{ name: string; age: number }>;
```
> Key remapping with as plus a template literal type renames each key, and Capitalize upper-cases its first letter.
---
### ❓ 7. Unwrap an Array or Promise
```ts
// Write ElementOf<T> that gives the item type of an array,
// and MyAwaited<T> that unwraps a Promise.
type A = ElementOf<string[]>; // string
type B = MyAwaited<Promise<number>>; // number
```
```ts
type ElementOf<T> = T extends readonly (infer E)[] ? E : never;
type MyAwaited<T> = T extends Promise<infer V> ? MyAwaited<V> : T;
```
> infer captures the inner type inside a conditional type. MyAwaited calls itself to unwrap nested promises.
---
### ❓ 8. Exhaustive switch
```ts
// Make TypeScript report an error if a new status is added
// to the union but not handled in the switch.
type Status = "idle" | "loading" | "success";
function label(s: Status): string { /* ... */ }
```
```ts
function label(s: Status): string {
  switch (s) {
    case "idle": return "Waiting";
    case "loading": return "Loading…";
    case "success": return "Done";
    default: {
      const unreachable: never = s; // error if a case is missing
      return unreachable;
    }
  }
}
```
> In the default branch s has been narrowed to never. If someone adds "error" to Status, s becomes "error" there and the assignment to never fails to compile.
---
### ❓ 9. Typed fetch wrapper
```ts
// Write getJSON<T>(url) that returns Promise<T>
// and throws on non-2xx responses.
const users = await getJSON<User[]>("/api/users"); // User[]
```
```ts
async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (await res.json()) as T;
}
```
> The caller supplies T, so every API call is typed. Remember the as T is a promise to the compiler only; validate untrusted data at runtime (for example with Zod).
---
### ❓ 10. Typed Event Emitter
```ts
// Make on/emit type-safe: event names and payloads must match.
type Events = { login: { user: string }; logout: undefined };
const bus = new Emitter<Events>();
bus.emit("login", { user: "A" }); // ✅
bus.emit("login", { id: 1 }); // ❌
```
```ts
class Emitter<E extends Record<string, unknown>> {
  private handlers: { [K in keyof E]?: ((payload: E[K]) => void)[] } = {};

  on<K extends keyof E>(event: K, fn: (payload: E[K]) => void) {
    (this.handlers[event] ||= []).push(fn);
  }

  emit<K extends keyof E>(event: K, payload: E[K]) {
    this.handlers[event]?.forEach((fn) => fn(payload));
  }
}
```
> The generic map E links each event name (K) to its payload type (E[K]), so a wrong name or payload is a compile error.
---
### ❓ 11. isDefined type guard
```ts
// Make this filter return string[] instead of (string | undefined)[]
const names = ["A", undefined, "B"].filter(/* ? */);
```
```ts
function isDefined<T>(value: T): value is NonNullable<T> {
  return value !== null && value !== undefined;
}
const names = ["A", undefined, "B"].filter(isDefined); // string[]
```
> A type guard with a value is ... return type tells filter how to narrow the array's item type. (TypeScript 5.5+ can also infer simple guards like x => x !== undefined.)
---
### ✍️ Practice Task
- Solve each challenge without looking, then compare with the answer.
- Paste your solutions into the TypeScript Playground with strict on and check for errors.
- Write MyOmit<T, K> and MyReturnType<T> from memory.
