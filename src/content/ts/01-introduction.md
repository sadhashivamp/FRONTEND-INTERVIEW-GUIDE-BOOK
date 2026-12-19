## TypeScript Introduction & Setup
TypeScript is JavaScript with types. We write .ts / .tsx files, the TypeScript compiler checks the types, and then it outputs normal JavaScript that browsers can run.
---
### 🔹 What is TypeScript? ⭐
> TypeScript is an open-source, statically typed superset of JavaScript developed by Microsoft. Every valid JavaScript program is also valid TypeScript, and TypeScript adds optional static types that are checked at compile time and removed in the final JavaScript.
---
### 🔹 Static vs Dynamic Typing
> In dynamic typing (JavaScript), types are checked only while the code runs, so errors appear at runtime. In static typing (TypeScript), types are checked before running (at compile time), so many errors are caught while writing code.
```ts
// JavaScript: error only when the code runs
function total(price, qty) { return price * qty; }
total("100", 2); // works silently, wrong logic

// TypeScript: error while coding
function totalTs(price: number, qty: number) { return price * qty; }
totalTs("100", 2); // ❌ Argument of type 'string' is not assignable to 'number'
```
---
### 🔹 Why Use TypeScript?
- Catches bugs early (typos, wrong types, missing properties)
- Better autocomplete and IntelliSense in VS Code
- Safe refactoring in big projects
- Code is self-documenting (types show what data looks like)
- Industry standard for React / Next.js projects
---
### 🔹 How TypeScript Works
> The TypeScript compiler (tsc) reads .ts files, checks the types, and transpiles them into JavaScript. Types never reach the browser. Tools like Vite, Next.js, Babel, esbuild and SWC also compile TypeScript.
```text
app.ts  →  tsc (type check + compile)  →  app.js  →  Browser / Node.js
```
---
### 🔹 Setup
```bash
npm install -D typescript
npx tsc --init        # creates tsconfig.json
npx tsc               # compile the project
npx tsc --noEmit      # only type check

# React + TypeScript project
npm create vite@latest my-app -- --template react-ts
# Next.js
npx create-next-app@latest   # choose TypeScript: Yes
```
---
### 🔹 tsconfig.json ⭐
> tsconfig.json is the configuration file that tells the TypeScript compiler which files to include and how strict the type checking should be.
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  },
  "include": ["src"]
}
```
- target → which JavaScript version to output
- strict → turns on all strict checks (recommended)
- jsx → how to handle JSX in .tsx files
- paths → import aliases like @/components
---
### 🔹 .ts vs .tsx
> .ts files contain plain TypeScript. .tsx files are used when the file contains JSX (React components).
---
### 🔹 Declaration Files (.d.ts)
> A declaration file contains only type information, no real code. It tells TypeScript the types of a JavaScript library. Many libraries ship types, others use @types packages.
```bash
npm install -D @types/lodash
```
---
### 🎯 Interview Questions
- What is TypeScript? Why do we use it? → A statically typed superset of JavaScript; it catches type errors at compile time, improves autocomplete and refactoring, and compiles to plain JavaScript.
- Is TypeScript compiled or interpreted? Does the browser run TS? → It is compiled (transpiled) to JavaScript; browsers only run the JavaScript output.
- Difference between static and dynamic typing? → Static types are checked before running (compile time); dynamic types are checked only while the code runs.
- What is tsconfig.json? What does strict do? → The compiler config file; strict turns on all strict checks such as strictNullChecks and noImplicitAny.
- Difference between .ts and .tsx? → .tsx is used when the file contains JSX; .ts is plain TypeScript.
- What are .d.ts files and @types packages? → Type-only files that describe JavaScript code; @types packages provide them for libraries without built-in types.
### ✍️ Practice Task
- Create a Vite React + TS project and look at its tsconfig.json.
- Convert one small JS file to TS and fix all type errors.
