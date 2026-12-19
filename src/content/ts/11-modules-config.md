## Modules, Declarations & tsconfig
Real projects mix your code, third-party JavaScript and build tools. This topic covers importing types, writing declarations for things TypeScript doesn't know about, the tsconfig options you'll meet at work, and how to migrate a JavaScript project.
---
### 🔹 Modules in TypeScript
> Any file with a top-level import or export is a module with its own scope. Files without them are global scripts, where top-level names can clash across files. Modern projects use ES modules everywhere.
```ts
// user.ts
export interface User { id: number; name: string }
export const getUser = (id: number): User => ({ id, name: "A" });

// app.ts
import { getUser, type User } from "./user";
```
---
### 🔹 import type & export type 🆕
> import type imports only the type, and it is completely removed from the JavaScript output. It makes intent clear and avoids loading a module only for its types. Required for some setups with isolatedModules.
```ts
import type { User } from "./types";
import { type Product, getProducts } from "./api"; // inline form

export type { User };
```
---
### 🔹 Namespaces vs Modules
> Namespaces (namespace App { }) are an older TypeScript way to group code under one global name. ES modules replaced them; today namespaces are mainly seen in old code and declaration files.
---
### 🔹 declare (Ambient Declarations)
> declare tells TypeScript that something exists at runtime without providing an implementation, for example a global variable added by a script tag.
```ts
declare const GOOGLE_MAPS_KEY: string;
declare function gtag(...args: unknown[]): void;
```
---
### 🔹 declare global ⭐
> Inside a module, declare global adds types to the global scope, for example a custom property on window.
```ts
// global.d.ts
export {};

declare global {
  interface Window {
    analytics: { track: (event: string) => void };
  }
}

window.analytics.track("signup"); // ✅ typed
```
---
### 🔹 Module Augmentation
> Module augmentation adds types to an existing library's module, using declaration merging. Common for extending theme types or Express request objects.
```ts
import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    brand: Palette["primary"];
  }
}
```
---
### 🔹 Typing Non-code Imports & Env Variables
> Bundlers let you import images, CSS modules and env variables. A .d.ts file tells TypeScript what they are. Vite creates vite-env.d.ts for this.
```ts
// vite-env.d.ts
/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

// any .d.ts
declare module "*.svg" {
  const src: string;
  export default src;
}
```
---
### ⚖️ tsconfig Options You'll See at Work
| Option | Meaning |
| target | JavaScript version of the output (e.g. ES2020) |
| module / moduleResolution | Module system and how imports are found (ESNext / Bundler) |
| strict | Turns on all strict type checks |
| jsx | How JSX is compiled (react-jsx) |
| baseUrl / paths | Import aliases like @/components |
| esModuleInterop | Allows default imports from CommonJS packages |
| skipLibCheck | Skips type checking inside .d.ts files (faster builds) |
| isolatedModules | Makes every file safe to compile alone (needed by Vite, esbuild, SWC) |
| noEmit | Only type check, let the bundler produce JavaScript |
| allowJs / checkJs | Include .js files, and optionally type check them |
---
### 🔹 Migrating JavaScript to TypeScript ⭐
> Migrate step by step instead of rewriting everything: the project keeps working at each step.
1. Add TypeScript and a tsconfig.json with allowJs: true (strict can start false)
1. Rename files to .ts / .tsx one by one, starting with utilities and shared types
1. Add types for API responses and component props first; they give the most value
1. Install @types packages for libraries, and write .d.ts files where needed
1. Replace any with real types or unknown, then turn on strict and fix the errors
1. Add tsc --noEmit to CI so type errors fail the build
---
### 🔹 Runtime Validation (Bonus)
> TypeScript types disappear at runtime, so they can't check data coming from an API or form. Libraries like Zod validate data at runtime and infer the TypeScript type from the same schema.
```ts
import { z } from "zod";

const UserSchema = z.object({ id: z.number(), name: z.string() });
type User = z.infer<typeof UserSchema>; // { id: number; name: string }

const user = UserSchema.parse(await res.json()); // throws if the shape is wrong
```
---
### 🎯 Interview Questions
- What is the difference between import and import type? → import type only brings in types and is fully removed from the JavaScript output.
- What does declare do? → It tells TypeScript that something exists at runtime without providing its implementation.
- How do you add a property to the window object type? → Use declare global { interface Window { ... } } inside a module .d.ts file.
- What is module augmentation? → Adding types to an existing module with declare module "name" { ... }, using declaration merging.
- What do esModuleInterop and skipLibCheck do? → esModuleInterop allows default imports from CommonJS modules; skipLibCheck skips checking .d.ts files to speed up builds.
- How would you migrate a large JavaScript project to TypeScript? → Gradually: allowJs, convert files one by one starting with shared code, type APIs and props first, add @types, then enable strict and check in CI.
- Do TypeScript types validate API data at runtime? → No, types are erased; use a runtime validator like Zod for untrusted data.
### ✍️ Practice Task
- Add a typed VITE_API_URL to import.meta.env in a Vite project.
- Add a typed window.appVersion property with declare global.
- Convert one JavaScript file in an old project to TypeScript using allowJs.
