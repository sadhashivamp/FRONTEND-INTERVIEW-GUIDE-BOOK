## React Router
React Router adds navigation to single-page React apps: different URLs show different components, without reloading the page.
---
### 🔹 Client-Side Routing ⭐
> Client-side routing means the browser does not request a new HTML page for each URL. JavaScript reads the URL and renders the matching component, using the History API to change the URL without a reload. This makes navigation fast in a Single Page Application (SPA).
---
### 🔹 Basic Setup
```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/:id" element={<ProductDetails />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>
```
---
### 🔹 Link & NavLink
> Link changes the URL without reloading the page (use it instead of an a tag for internal links). NavLink is like Link but adds an active class/style when its route matches.
```jsx
<Link to="/cart">Cart</Link>
<NavLink to="/orders" className={({ isActive }) => (isActive ? "active" : "")}>Orders</NavLink>
```
---
### 🔹 useNavigate
> useNavigate gives a function to navigate in code, for example after login or form submit.
```jsx
const navigate = useNavigate();
navigate("/dashboard");
navigate(-1); // go back
navigate("/login", { replace: true }); // replace history entry
```
---
### 🔹 useParams & useSearchParams
> useParams reads dynamic URL segments like :id. useSearchParams reads and updates query strings like ?sort=price.
```jsx
const { id } = useParams(); // /products/42 → "42"
const [searchParams, setSearchParams] = useSearchParams();
const sort = searchParams.get("sort"); // ?sort=price
setSearchParams({ sort: "rating" });
```
---
### 🔹 Nested Routes & Outlet ⭐
> Nested routes render child routes inside a parent layout. Outlet marks where the child route appears. Useful for shared layouts like dashboards.
```jsx
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<Overview />} />
  <Route path="orders" element={<Orders />} />
</Route>

function DashboardLayout() {
  return (
    <>
      <Sidebar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
```
---
### 🔹 Protected Routes ⭐
> A protected route checks if the user is logged in (or has a role) before showing the page, otherwise redirects to login.
```jsx
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}

<Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
```
---
### 🔹 Lazy Loading Routes
```jsx
const Admin = lazy(() => import("./pages/Admin"));
<Route path="/admin" element={<Suspense fallback={<Spinner />}><Admin /></Suspense>} />
```
---
### 🔹 BrowserRouter vs HashRouter
> BrowserRouter uses clean URLs (/products) and needs the server to return index.html for all routes. HashRouter uses # in the URL (/#/products) and works on any static host without server config.
---
### 🔹 Data Routers (v6.4+)
> createBrowserRouter with loaders and actions lets routes fetch data before rendering and handle form submissions.
```jsx
const router = createBrowserRouter([
  {
    path: "/products/:id",
    element: <ProductDetails />,
    loader: ({ params }) => fetch(`/api/products/${params.id}`),
  },
]);

function ProductDetails() {
  const product = useLoaderData();
  return <h1>{product.title}</h1>;
}
```
---
### 🎯 Interview Questions
- What is client-side routing? How is it different from server-side routing? → Client-side routing swaps components in JavaScript using the History API, with no page reload; server-side routing requests a new HTML page from the server for every URL.
- Difference between Link and an a tag? → Link changes the URL with the History API and keeps the app loaded; an a tag makes the browser reload the whole page.
- How do you read URL params and query strings? → useParams() for :id segments and useSearchParams() for ?key=value.
- How do you create a protected route? → A wrapper component that checks auth and returns <Navigate to="/login" replace /> when the user isn't allowed, otherwise renders children.
- What are nested routes and Outlet? → Child routes rendered inside a parent layout route; Outlet marks where the child appears.
- Why do BrowserRouter apps show 404 on refresh on some hosts? How to fix? → The server looks for a real file at /products and doesn't find one. Configure it to return index.html for all routes, or use HashRouter on static hosts.
### ✍️ Practice Task
- Add routes to PPS Store: Home, Products, Product Details (:id), Cart, Checkout (protected).
- Add sorting with useSearchParams.
