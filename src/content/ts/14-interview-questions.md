## Top TypeScript Interview Questions
The most asked TypeScript questions in frontend interviews, with short and clear answers. Say the answer out loud first, then tap Show answer to check. Revise these before every interview.
---
### 🎯 Basics
- What is TypeScript and why use it? ⭐ → TypeScript is a superset of JavaScript that adds static types. It catches type errors at compile time, gives better autocomplete and refactoring in the editor, and makes large codebases easier to maintain. It compiles to plain JavaScript.
- Does TypeScript run in the browser? → No. Browsers run JavaScript. TypeScript is compiled (transpiled) to JavaScript by tsc, Babel, esbuild or SWC, and all types are removed in the output.
- What is strict mode in tsconfig? → "strict": true turns on a group of strict checks, like strictNullChecks (null/undefined must be handled) and noImplicitAny (no hidden any types). It is recommended for all new projects.
- What is a .d.ts file? → A declaration file contains only type information (no implementation). It describes the types of JavaScript code or libraries so TypeScript can type-check them, e.g. @types/react.
- What is type inference? → TypeScript automatically works out a type from the value, so let count = 10 is a number without writing : number.
- Difference between any, unknown and never? ⭐ → any turns off type checking completely. unknown means "we don't know the type yet" and is safe, because we must narrow it before using it. never means a value that never happens, like a function that always throws or an impossible case in a switch.
- What is the difference between void and never? → void means the function returns nothing useful (it finishes normally and returns undefined). never means the function never finishes normally (it throws or runs forever).
- Enum vs union of string literals? → Enums create a real JavaScript object at runtime. String literal unions ("sm" | "md" | "lg") exist only at compile time, are lighter, and are usually preferred in modern React code.
---
### 🎯 Types & Narrowing
- Difference between interface and type? ⭐ → Both describe the shape of an object. interface can be extended with extends and supports declaration merging. type can also describe unions, intersections, primitives, tuples and mapped/conditional types, but cannot be re-declared. Use interface for object shapes/props, type for unions and complex types.
- What is a union vs an intersection type? → A union (A | B) means the value can be A or B. An intersection (A & B) means the value must have everything from A and B.
- What is type narrowing? ⭐ → Narrowing is when TypeScript reduces a wide type (like string | number) to a more specific type inside a code block, using checks like typeof, instanceof, in, equality checks or custom type guards.
- What is a custom type guard? → A function with a return type like value is Product; when it returns true, TypeScript treats the value as Product in that branch.
- What is a discriminated union? → A union of object types that share a literal field (like status: "loading" | "success"). Checking that field narrows to the exact shape, which is ideal for API states and reducer actions.
- What is a type assertion (as)? Is it safe? → A type assertion tells the compiler "trust me, this value is of this type" using as. It does not change or check the value at runtime, so a wrong assertion can cause runtime bugs. Prefer narrowing when possible.
- What is the non-null assertion operator (!)? → Adding ! after a value tells TypeScript the value is not null or undefined, e.g. document.getElementById("root")!. It removes the error but gives no runtime safety.
- What is a tuple? → An array with a fixed length and a fixed type at each position, like [string, number]; useState returns one.
- What is structural typing? ⭐ → TypeScript compares types by shape, not by name: any object with the required properties fits, even if its type has a different name.
- What is an excess property check? → When you pass an object literal directly, TypeScript reports properties the target type doesn't declare, to catch typos.
- Difference between object, {} and Object? → object is any non-primitive; {} is any value except null/undefined (even strings); Object behaves like {} and should be avoided.
- What is the type of the error in a catch block? → unknown in strict mode, so you narrow it with instanceof Error before reading message.
---
### 🎯 Generics & Utility Types
- What are generics? ⭐ → Generics let us write reusable functions, components and types that work with many types while still keeping type safety, using a type parameter like <T>.
- Difference between using any and a generic? → any loses the type information; a generic keeps the exact type, so first<T>(arr: T[]): T returns a number for number arrays.
- What is a generic constraint? → T extends Something limits which types can be used, so you can safely access properties, e.g. T extends { length: number }.
- Name some utility types. ⭐ → Partial, Required, Readonly, Pick, Omit, Record, Exclude, Extract, NonNullable, ReturnType, Parameters, Awaited.
- Difference between Pick and Omit? → Pick keeps only the listed properties; Omit removes the listed properties and keeps the rest.
- Difference between Exclude and Omit? → Exclude removes members from a union type; Omit removes properties from an object type.
- How would you write your own Partial? → type MyPartial<T> = { [K in keyof T]?: T[K] } — a mapped type that makes every key optional.
- What does keyof do? → keyof takes an object type and gives a union of its keys as string literal types, e.g. keyof User gives "id" | "name".
- What is a conditional type and infer? → T extends U ? X : Y chooses a type based on a condition, and infer captures a type inside it, like the return type of a function.
---
### 🎯 Modern Features & Classes
- What is as const? → as const makes a value deeply readonly and keeps literal types instead of widening them ("admin" stays "admin", not string).
- What is the satisfies operator? → satisfies checks that a value matches a type without changing the inferred type of the value, so we keep the more specific types.
- What are public, private and protected? → public members are accessible anywhere, private only inside the class, protected inside the class and its subclasses.
- Difference between TypeScript private and #private? → private is a compile-time check that disappears in JavaScript; #private is a real JavaScript private field enforced at runtime.
- What is an abstract class? → A base class that can't be created with new; it can contain abstract methods that subclasses must implement and normal methods with code.
- What is the difference between readonly and const? → const stops a variable from being re-assigned; readonly stops a property from being changed.
- What is the difference between import and import type? → import type only brings in types and is removed completely from the JavaScript output.
- How do you add a custom property to window? → In a .d.ts module file: declare global { interface Window { myProp: string } }
- How would you migrate a JavaScript project to TypeScript? → Gradually: enable allowJs, convert files one by one starting with shared code, type API data and props first, add @types, then turn on strict and run tsc in CI.
- What are decorators? → Functions applied with @ to classes, methods or properties to add behaviour or metadata, used by Angular and NestJS.
---
### 🎯 TypeScript with React
- How do you type React props and state? ⭐ → Define a props type, e.g. type ButtonProps = { label: string; onClick: () => void }, use it on the component parameter, and pass a generic to useState when it can't be inferred: useState<User | null>(null).
- What is the type of children? → React.ReactNode
- How do you type an input change event? → (e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)
- How do you type useRef for a DOM element? → useRef<HTMLInputElement>(null), and access it with ref.current?.focus().
- Should you use React.FC? → It's optional. Most teams type props directly on a normal function because it is simpler and works well with generic components.
- How do you type Redux Toolkit hooks? → Export RootState = ReturnType<typeof store.getState> and AppDispatch = typeof store.dispatch, then create useAppSelector and useAppDispatch with .withTypes().
- How do you type API responses? → Create a type for the data and use it as the return type, e.g. async function getProducts(): Promise<Product[]>, or a generic ApiResponse<T>.
---
### ✍️ Practice Task
- Answer every question out loud without looking.
- Write your own Partial and Pick using mapped types.
- Convert one of your JavaScript components to TypeScript using what you've revised.
