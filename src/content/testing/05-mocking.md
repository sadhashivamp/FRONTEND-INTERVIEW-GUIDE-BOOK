## Mocking (jest.fn, jest.mock, spyOn, MSW) ⭐
Mocking replaces real dependencies (APIs, modules, timers, callbacks) with fake versions we control, so tests are fast, reliable and focused on our code.
---
### 🔹 Mock
> A mock is a fake implementation of a function, module or API used in tests. It lets us control what the dependency returns and check how it was called, without running the real thing (like a network request).
---
### 🔹 jest.fn() ⭐
> jest.fn() creates a mock function that records every call (arguments, how many times) and can return values we choose. Perfect for testing callback props.
```jsx
test("calls onAdd with product id", async () => {
  const onAdd = jest.fn();
  render(<ProductCard product={{ id: 7, title: "Shoes" }} onAdd={onAdd} />);
  await userEvent.click(screen.getByRole("button", { name: /add/i }));
  expect(onAdd).toHaveBeenCalledTimes(1);
  expect(onAdd).toHaveBeenCalledWith(7);
});

const getPrice = jest.fn().mockReturnValue(999);
const fetchUser = jest.fn().mockResolvedValue({ name: "A" }); // async
const failing = jest.fn().mockRejectedValue(new Error("fail"));
```
---
### 🔹 jest.mock() (Module Mocking) ⭐
> jest.mock replaces a whole imported module with automatic or custom mocks for every test in the file.
```jsx
import { getProducts } from "../api/products";
jest.mock("../api/products");

test("shows products", async () => {
  getProducts.mockResolvedValue([{ id: 1, title: "Shoes" }]);
  render(<ProductList />);
  expect(await screen.findByText("Shoes")).toBeInTheDocument();
});

// custom factory
jest.mock("axios", () => ({ get: jest.fn() }));
```
---
### 🔹 jest.spyOn()
> jest.spyOn watches an existing method on an object, records its calls and can optionally replace its implementation. Restore it with mockRestore.
```js
const spy = jest.spyOn(console, "error").mockImplementation(() => {});
// ... test ...
spy.mockRestore();

jest.spyOn(window, "fetch").mockResolvedValue({ ok: true, json: async () => [] });
```
---
### ⚖️ jest.fn vs jest.mock vs jest.spyOn
| | jest.fn | jest.mock | jest.spyOn |
| Mocks | One function | Whole module | One method on an object |
| Original kept | — | ❌ Replaced | ✅ Can restore |
| Typical use | Callback props | API / library modules | console, Date, window methods |
---
### 🔹 Mock Service Worker (MSW) ⭐
> MSW intercepts real network requests (fetch/axios) at the network level and returns mock responses. Components keep their real data-fetching code, so tests are closer to production. The same handlers can be used in development and tests.
```js
// mocks/handlers.js
import { http, HttpResponse } from "msw";
export const handlers = [
  http.get("/api/products", () => HttpResponse.json([{ id: 1, title: "Shoes" }])),
];

// jest.setup.js
import { setupServer } from "msw/node";
export const server = setupServer(...handlers);
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// override for an error case in one test
server.use(http.get("/api/products", () => new HttpResponse(null, { status: 500 })));
```
---
### 🔹 Fake Timers
> jest.useFakeTimers() replaces setTimeout/setInterval so tests can jump in time with jest.advanceTimersByTime(ms) instead of waiting.
---
### 🔹 Cleaning Up Mocks
- mockClear → clears call history
- mockReset → clears history + implementation
- mockRestore → restores original (for spyOn)
- jest.clearAllMocks() in beforeEach, or clearMocks: true in config
---
### 🎯 Interview Questions
- What is mocking? Why do we need it? → Replacing real dependencies with controlled fakes so tests are fast, deterministic and don't hit real networks or services.
- Difference between jest.fn, jest.mock and jest.spyOn? ⭐ → jest.fn creates a standalone mock function; jest.mock replaces a whole module; jest.spyOn wraps an existing object method and can restore it.
- How do you mock an API call in a component test? → Use MSW handlers to return fake responses (preferred), or jest.mock the API module and set mockResolvedValue.
- What is MSW and why is it better than mocking fetch directly? → It intercepts requests at the network level, so the component's real fetch/axios code runs unchanged and handlers are reusable in dev and tests.
- Difference between mockClear, mockReset and mockRestore? → mockClear resets call history; mockReset also removes implementations; mockRestore puts back the original method (for spies).
- How do you test code that uses setTimeout? → jest.useFakeTimers() and then jest.advanceTimersByTime(ms) (wrapped in act for React updates).
### ✍️ Practice Task
- Test ProductList with MSW: success, empty and error states.
- Test that a Delete button calls its onDelete prop with the right id.
