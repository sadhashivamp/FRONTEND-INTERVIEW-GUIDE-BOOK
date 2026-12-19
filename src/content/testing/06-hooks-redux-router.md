## Testing Hooks, Redux, Context & Router
Real components depend on a Redux store, routing or context. Tests must provide those wrappers, just like the real app does.
---
### 🔹 Testing Custom Hooks (renderHook) ⭐
> renderHook from React Testing Library renders a custom hook inside a test component and returns result.current, the hook's latest return value. Updates that change state are wrapped in act().
```js
import { renderHook, act } from "@testing-library/react";
import { useCounter } from "./useCounter";

test("increments counter", () => {
  const { result } = renderHook(() => useCounter(0));
  act(() => result.current.increment());
  expect(result.current.count).toBe(1);
});
```
---
### 🔹 Testing Hooks with Timers (useDebounce)
```js
jest.useFakeTimers();
test("debounces value", () => {
  const { result, rerender } = renderHook(({ v }) => useDebounce(v, 500), { initialProps: { v: "a" } });
  rerender({ v: "ab" });
  expect(result.current).toBe("a");
  act(() => jest.advanceTimersByTime(500));
  expect(result.current).toBe("ab");
});
```
---
### 🔹 Testing Redux Reducers (Pure Functions)
> Reducers are pure functions, so they are the easiest to test: give state + action, check the new state.
```js
import reducer, { addToCart } from "./cartSlice";

test("adds a new item", () => {
  const state = reducer({ items: [] }, addToCart({ id: 1, price: 999 }));
  expect(state.items).toEqual([{ id: 1, price: 999, qty: 1 }]);
});
```
---
### 🔹 Testing Connected Components (Custom Render) ⭐
> The recommended approach is to render components with a real Redux store (not a mocked store), using a custom render helper that wraps them in Provider.
```jsx
// test-utils.jsx
export function renderWithProviders(ui, { preloadedState = {}, route = "/" } = {}) {
  const store = configureStore({ reducer: { cart: cartReducer }, preloadedState });
  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
      </Provider>
    );
  }
  return { store, ...render(ui, { wrapper: Wrapper }) };
}

// CartBadge.test.jsx
test("shows cart count", () => {
  renderWithProviders(<CartBadge />, { preloadedState: { cart: { items: [{ id: 1, qty: 2 }] } } });
  expect(screen.getByText("2")).toBeInTheDocument();
});
```
---
### 🔹 Testing React Router
> Use MemoryRouter with initialEntries to start at a specific URL, and check that the right page renders or that navigation happens.
```jsx
render(
  <MemoryRouter initialEntries={["/products/42"]}>
    <Routes><Route path="/products/:id" element={<ProductPage />} /></Routes>
  </MemoryRouter>
);
expect(await screen.findByText(/product 42/i)).toBeInTheDocument();
```
---
### 🔹 Testing Context
```jsx
render(
  <AuthContext.Provider value={{ user: { name: "Chinna" }, logout: jest.fn() }}>
    <Navbar />
  </AuthContext.Provider>
);
expect(screen.getByText(/chinna/i)).toBeInTheDocument();
```
---
### 🔹 Testing Next.js Components
> Mock next/navigation hooks (useRouter, usePathname) with jest.mock. Async Server Components are best tested with E2E tools.
```js
jest.mock("next/navigation", () => ({ useRouter: () => ({ push: jest.fn() }), usePathname: () => "/" }));
```
---
### 🎯 Interview Questions
- How do you test a custom hook? → With renderHook: read result.current, trigger updates inside act(), and use rerender for new props.
- How do you test a component that uses Redux? → Render it inside a Provider with a real store (a renderWithProviders helper with preloadedState) and assert on the UI.
- Should you mock the Redux store or use a real one? Why? → Use a real store: it tests reducers, selectors and components together the way the app runs, and doesn't break when internals change.
- How do you test routing / a page at a specific URL? → Wrap it in MemoryRouter with initialEntries set to the URL and define the matching Route.
- How do you test a component that uses context? → Wrap it in the context Provider with a test value (mock functions for callbacks).
- How do you test code with setTimeout? → Use jest.useFakeTimers() and advance time with jest.advanceTimersByTime inside act.
### ✍️ Practice Task
- Write a renderWithProviders helper for PPS Store.
- Test cartSlice reducers and the CartBadge component.
