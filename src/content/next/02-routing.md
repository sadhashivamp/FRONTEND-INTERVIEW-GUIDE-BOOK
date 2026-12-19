## Routing in the App Router ⭐
Next.js uses file-system routing: folders inside app/ become URL segments, and special files decide what each route shows.
---
### 🔹 File-Based Routing ⭐
> File-based routing means the folder structure inside the app directory defines the URLs. A folder creates a route segment, and a page.js file inside it makes that route publicly accessible.
```text
app/
  page.js                  → /
  about/page.js            → /about
  products/page.js         → /products
  products/[id]/page.js    → /products/42
  blog/[...slug]/page.js   → /blog/a/b/c
  (shop)/cart/page.js      → /cart  (route group, not in URL)
```
---
### 🔹 Special Files
- page.js → the UI of a route (makes it accessible)
- layout.js → shared UI that wraps child routes; keeps state on navigation
- loading.js → loading UI (automatic Suspense boundary)
- error.js → error UI for the segment (must be a Client Component)
- not-found.js → UI for notFound() or unknown routes
- template.js → like layout but re-mounts on every navigation
- route.js → API endpoint (Route Handler)
---
### 🔹 Layouts ⭐
> A layout is UI that is shared between multiple pages, like a navbar or sidebar. Layouts are nested: the root layout wraps everything (and must contain html and body), and child layouts wrap only their segment. Layouts don't re-render when navigating between their child pages.
```jsx
// app/layout.js
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><Navbar />{children}<Footer /></body>
    </html>
  );
}

// app/dashboard/layout.js
export default function DashboardLayout({ children }) {
  return <div className="flex"><Sidebar /><main>{children}</main></div>;
}
```
---
### 🔹 Dynamic Routes
> A folder name in square brackets creates a dynamic segment. The value is available in params.
```jsx
// app/products/[id]/page.js
export default async function ProductPage({ params }) {
  const { id } = await params; // Next 15: params is a Promise
  const product = await getProduct(id);
  if (!product) notFound();
  return <h1>{product.title}</h1>;
}

// Pre-build these paths at build time (SSG)
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: String(p.id) }));
}
```
---
### 🔹 Navigation
```jsx
import Link from "next/link";
<Link href="/products/42">View</Link>

"use client";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
const router = useRouter();
router.push("/checkout");
const pathname = usePathname();   // "/products"
const params = useSearchParams(); // ?sort=price

// Server-side redirect
import { redirect } from "next/navigation";
redirect("/login");
```
---
### 🔹 Route Groups & Private Folders
> (folder) groups routes without adding to the URL, useful for different layouts. _folder is private and never becomes a route (for components/utils).
---
### 🔹 Parallel & Intercepting Routes (Advanced)
> Parallel routes (@slot folders) show multiple pages in one layout (like a dashboard with panels). Intercepting routes ((.)photo) show a route inside a modal while keeping the current page, like Instagram photo modals.
---
### 🎯 Interview Questions
- How does file-based routing work in the App Router? → Each folder in app/ is a URL segment and a page.js inside it makes the route public; brackets create dynamic segments.
- What are page.js, layout.js, loading.js, error.js and not-found.js? → page is the route UI; layout wraps children and persists; loading is a Suspense fallback; error is an error boundary (client); not-found renders for notFound() or unknown URLs.
- How do nested layouts work? Do layouts re-render on navigation? → Each segment's layout wraps the layouts and pages below it. When navigating between sibling pages the shared layout keeps its state and does not re-render.
- How do you create dynamic routes? What is generateStaticParams? → Name a folder [id] and read params.id. generateStaticParams returns the list of params to prerender at build time.
- How do you navigate programmatically? → useRouter().push() in a Client Component, or redirect() on the server.
- What are route groups? → Folders in parentheses, like (shop), that organize routes and share layouts without appearing in the URL.
### ✍️ Practice Task
- Create routes: /, /products, /products/[id], /dashboard with its own layout.
- Add loading.js and error.js to the products route.
