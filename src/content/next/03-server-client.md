## Server Components vs Client Components ⭐
In the App Router, every component is a Server Component by default. We add "use client" only where we need interactivity. Choosing correctly makes apps faster and smaller.
---
### 🔹 Server Component ⭐
> A React Server Component (RSC) runs only on the server. It can be async, read data directly from APIs or databases, and use secrets safely. Its JavaScript is never sent to the browser, only the rendered result, so it reduces the bundle size. It cannot use state, effects, event handlers or browser APIs.
```jsx
// app/products/page.js  (Server Component by default)
export default async function ProductsPage() {
  const products = await db.product.findMany();
  return <ProductGrid products={products} />;
}
```
---
### 🔹 Client Component ⭐
> A Client Component is marked with "use client" at the top of the file. It is pre-rendered on the server and then hydrated in the browser, so it can use useState, useEffect, event handlers, context and browser APIs.
```jsx
"use client";
import { useState } from "react";

export default function AddToCartButton({ productId }) {
  const [added, setAdded] = useState(false);
  return <button onClick={() => setAdded(true)}>{added ? "Added ✓" : "Add to cart"}</button>;
}
```
---
### ⚖️ Comparison
| | Server Component | Client Component |
| Directive | Default (none) | "use client" |
| Runs on | Server only | Server (pre-render) + browser |
| JS sent to browser | ❌ No | ✅ Yes |
| async / direct DB access | ✅ | ❌ |
| useState / useEffect / onClick | ❌ | ✅ |
| Secrets (API keys) | ✅ Safe | ❌ Never |
---
### 🔹 When to Use Which
- Server → fetching data, reading from DB, large dependencies, static content, SEO content
- Client → buttons, forms with state, modals, animations, useEffect, localStorage, context providers
---
### 🔹 Composition Rules ⭐
> "use client" marks a boundary: everything imported into a Client Component also becomes client code. A Client Component cannot import a Server Component directly, but a Server Component can be passed into a Client Component as children or props.
```jsx
// ✅ Server page passes server content into a client wrapper
<ClientModal>
  <ServerProductDetails id={id} />
</ClientModal>
```
---
### 🔹 Best Practice: Push "use client" Down
> Keep pages and layouts as Server Components, and make only the small interactive pieces (like AddToCartButton) Client Components. This keeps the JavaScript bundle small.
---
### 🔹 Passing Props from Server to Client
> Props passed from a Server Component to a Client Component must be serializable (strings, numbers, plain objects, arrays). Functions cannot be passed (except Server Actions).
---
### 🔹 Context Providers
> Context needs a Client Component. Create a Providers component with "use client" and wrap children in the root layout.
```jsx
// app/providers.jsx
"use client";
export function Providers({ children }) {
  return <ReduxProvider store={store}><ThemeProvider>{children}</ThemeProvider></ReduxProvider>;
}
```
---
### 🔹 server-only Package
> Importing "server-only" in a file makes the build fail if that file is ever imported into client code, protecting secrets.
---
### 🎯 Interview Questions
- What are React Server Components? → Components that run only on the server, can be async and access data directly, and send rendered output instead of JavaScript to the browser.
- Difference between Server and Client Components? ⭐ → Server Components run only on the server, ship no JS and can't use state or events; Client Components ("use client") are pre-rendered and hydrated, so they can use hooks, events and browser APIs.
- When do you need "use client"? → When the component uses state, effects, event handlers, context, browser APIs or client-only libraries.
- Can a Client Component import a Server Component? How do you combine them? → No, imports into a client file become client code. Instead pass the Server Component as children or a prop from a server parent.
- Why should you push "use client" down the tree? → So only small interactive leaves ship JavaScript, keeping the bundle small and most rendering on the server.
- Why must props from server to client be serializable? → They are sent over the network in the RSC payload, so only data (not functions or class instances) can cross, except Server Actions.
### ✍️ Practice Task
- Build a product page as a Server Component with a Client AddToCartButton.
- Create a Providers client component for Redux and theme.
