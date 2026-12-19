## Server Actions & Route Handlers
Next.js is full-stack. Route Handlers create API endpoints, and Server Actions let us run server code (like saving to a database) directly from forms and components.
---
### 🔹 Route Handlers ⭐
> Route Handlers are API endpoints in the App Router. A route.js (or route.ts) file inside the app folder exports functions named after HTTP methods (GET, POST, PUT, PATCH, DELETE), which receive a Request and return a Response.
```js
// app/api/products/route.js  →  /api/products
export async function GET() {
  const products = await db.product.findMany();
  return Response.json(products);
}

export async function POST(request) {
  const body = await request.json();
  const product = await db.product.create({ data: body });
  return Response.json(product, { status: 201 });
}

// app/api/products/[id]/route.js
export async function GET(request, { params }) {
  const { id } = await params;
  const product = await db.product.findUnique({ where: { id } });
  if (!product) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(product);
}
```
- Use for: webhooks, public APIs, mobile app backends, third-party integrations.
---
### 🔹 Server Actions ⭐
> Server Actions are async functions marked with "use server" that run only on the server. They can be passed to a form's action prop or called from client components, so we can create, update or delete data without writing an API route or fetch call.
```jsx
// app/actions.js
"use server";
import { revalidatePath } from "next/cache";

export async function addReview(formData) {
  const text = formData.get("text");
  if (!text) return { error: "Review is required" };
  await db.review.create({ data: { text } });
  revalidatePath("/products"); // refresh cached data
}

// app/products/page.js (Server Component)
import { addReview } from "../actions";
export default function Page() {
  return (
    <form action={addReview}>
      <textarea name="text" />
      <button type="submit">Submit</button>
    </form>
  );
}
```
---
### 🔹 Server Actions in Client Components
```jsx
"use client";
import { useActionState } from "react";
import { addReview } from "../actions";

export function ReviewForm() {
  // with useActionState the action receives (prevState, formData)
  const [state, formAction, isPending] = useActionState(addReview, null);
  return (
    <form action={formAction}>
      <textarea name="text" />
      {state?.error && <p>{state.error}</p>}
      <button disabled={isPending}>{isPending ? "Saving..." : "Submit"}</button>
    </form>
  );
}
```
---
### 🔹 revalidatePath & revalidateTag
> After changing data, revalidatePath("/products") or revalidateTag("products") clears the cached data so pages show fresh results.
---
### ⚖️ Server Actions vs Route Handlers
| | Server Actions | Route Handlers |
| Called from | Forms / your own components | Any client via HTTP |
| Need fetch code | ❌ No | ✅ Yes |
| Best for | Mutations inside the app | Public APIs, webhooks |
| Works without JS | ✅ Forms (progressive enhancement) | ❌ |
---
### 🔹 Security Note
> Server Actions are public endpoints under the hood. Always validate input (e.g. Zod) and check authentication/authorization inside each action.
---
### 🎯 Interview Questions
- What are Route Handlers? How do you create a GET and POST API? → API endpoints defined in a route.js file; export async GET and POST functions that take a Request and return Response.json(...).
- What are Server Actions? What does "use server" do? → Async server functions you can call from forms or components without writing an API. "use server" marks them so Next.js exposes them as server endpoints and keeps their code off the client.
- How do you refresh data after a Server Action? → Call revalidatePath or revalidateTag inside the action (or redirect), so cached pages refetch.
- Server Actions vs Route Handlers: when to use which? → Server Actions for mutations from your own UI; Route Handlers for public APIs, webhooks and clients outside the app.
- Why must you validate input in Server Actions? → They are reachable over HTTP by anyone, so input and auth must be checked on the server every time.
### ✍️ Practice Task
- Create /api/products with GET and POST.
- Build an "Add review" form with a Server Action and useActionState.
