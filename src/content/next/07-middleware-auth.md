## Middleware & Authentication
Middleware runs before a request reaches a page, which makes it the right place for login checks, redirects and request rewrites.
---
### 🔹 Middleware ⭐
> Middleware in Next.js is a function in a middleware.js file at the project root that runs before a request is completed. Based on the request (URL, cookies, headers), it can redirect, rewrite, set headers/cookies, or let the request continue. It runs on the Edge runtime, so it must be fast and light.
```js
// middleware.js
import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("token")?.value;
  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/checkout/:path*"], // only these routes
};
```
---
### 🔹 Common Middleware Uses
- Protect routes (redirect to /login if not authenticated)
- Role-based access (admin pages)
- Redirect old URLs, A/B testing with rewrites
- Localization (redirect to /en or /te based on Accept-Language)
- Add security headers
---
### 🔹 redirect vs rewrite
> A redirect changes the URL in the browser to a new path. A rewrite shows content from another path while keeping the original URL visible.
---
### 🔹 Authentication vs Authorization
> Authentication verifies who the user is (login). Authorization decides what the user is allowed to do (roles/permissions).
---
### 🔹 Session vs JWT
> In session-based auth, the server stores the session and the browser keeps a session ID cookie. In JWT-based auth, a signed token holds the user info and is sent with each request; the server verifies the signature without storing sessions.
---
### 🔹 Where to Store Tokens ⭐
> Store auth tokens in httpOnly, secure, sameSite cookies. They are sent automatically and JavaScript cannot read them, which protects against XSS. Avoid localStorage for tokens.
```js
// Route handler: set cookie after login
import { cookies } from "next/headers";
export async function POST(req) {
  const { email, password } = await req.json();
  const token = await loginUser(email, password);
  const cookieStore = await cookies(); // async in Next 15
  cookieStore.set("token", token, { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
  return Response.json({ ok: true });
}
```
---
### 🔹 Auth.js (NextAuth)
> Auth.js (NextAuth) is the most popular auth library for Next.js. It supports OAuth providers (Google, GitHub), email and credentials login, sessions and JWTs. Other options: Clerk, Supabase Auth, Firebase Auth.
```jsx
// Server Component
import { auth } from "@/auth";
export default async function Dashboard() {
  const session = await auth();
  if (!session) redirect("/login");
  return <h1>Welcome {session.user.name}</h1>;
}
```
---
### 🔹 Defense in Depth
> Middleware checks are a first layer. Always verify the user again on the server where data is read or changed (Server Components, Server Actions, Route Handlers).
---
### 🎯 Interview Questions
- What is middleware in Next.js? Where does it run? → A function in middleware.js that runs before a request completes to redirect, rewrite or set headers. It runs on the Edge runtime by default.
- How do you protect routes in Next.js? → Check the auth cookie in middleware and redirect to /login, then verify the session again in Server Components, Server Actions and Route Handlers.
- What is the matcher config? → An exported config.matcher that limits which paths the middleware runs on.
- Redirect vs rewrite? → A redirect changes the browser URL; a rewrite serves another path's content while the URL stays the same.
- Authentication vs authorization? → Authentication checks who you are; authorization checks what you're allowed to do.
- Where should you store a JWT and why? → In an httpOnly, secure, sameSite cookie, because JavaScript can't read it (safer against XSS) and the browser sends it automatically.
### ✍️ Practice Task
- Protect /dashboard with middleware using a cookie.
- Add Google login with Auth.js.
