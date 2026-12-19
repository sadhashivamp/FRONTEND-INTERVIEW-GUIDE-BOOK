## User Events & Async Testing
Real users click, type, select and wait for data. Tests should do the same: simulate interactions with user-event and wait for async UI updates.
---
### 🔹 user-event ⭐
> @testing-library/user-event simulates real user interactions in the browser: a click includes hover, mousedown, focus, mouseup and click; typing fires keyboard and input events for each character. Its methods are async, so we await them.
```jsx
import userEvent from "@testing-library/user-event";

test("logs in", async () => {
  const user = userEvent.setup();
  render(<LoginForm onLogin={jest.fn()} />);

  await user.type(screen.getByLabelText(/email/i), "chinna@test.com");
  await user.type(screen.getByLabelText(/password/i), "secret123");
  await user.click(screen.getByRole("button", { name: /login/i }));
});
```
---
### 🔹 Common user-event Methods
```js
await user.click(element);
await user.dblClick(element);
await user.type(input, "hello");
await user.clear(input);
await user.selectOptions(select, "m");
await user.keyboard("{Enter}");
await user.tab();              // move focus
await user.hover(element);
await user.upload(fileInput, file);
```
---
### 🔹 fireEvent vs userEvent ⭐
> fireEvent dispatches one single DOM event (e.g. only "click"). userEvent simulates the full sequence a real user triggers, catching more bugs (like disabled buttons or focus issues). Prefer userEvent.
```js
fireEvent.change(input, { target: { value: "abc" } }); // one event
await user.type(input, "abc");                         // realistic typing
```
---
### 🔹 Async UI: findBy ⭐
> findBy queries return a Promise that resolves when the element appears (default timeout 1000ms). Use them for content that shows after an API call or state update.
```jsx
render(<ProductList />);
expect(screen.getByText(/loading/i)).toBeInTheDocument();
expect(await screen.findByText("Running Shoes")).toBeInTheDocument();
```
---
### 🔹 waitFor
> waitFor retries an assertion until it passes or times out. Use it for things that are not "find an element", like checking a mock was called or an element disappeared.
```js
await waitFor(() => expect(mockSave).toHaveBeenCalledTimes(1));
await waitForElementToBeRemoved(() => screen.queryByText(/loading/i));
```
- Don't put side effects (clicks) inside waitFor; only assertions.
---
### 🔹 Full Example: Form Validation
```jsx
test("shows error for invalid email", async () => {
  const user = userEvent.setup();
  render(<SignupForm />);
  await user.type(screen.getByLabelText(/email/i), "wrong");
  await user.click(screen.getByRole("button", { name: /sign up/i }));
  expect(await screen.findByText(/invalid email/i)).toBeInTheDocument();
});
```
---
### 🔹 act() Warnings
> "not wrapped in act(...)" means a state update happened after the test finished checking. Fix it by awaiting the UI change with findBy or waitFor instead of adding act manually.
---
### 🎯 Interview Questions
- Difference between fireEvent and userEvent? ⭐ → fireEvent dispatches a single event; userEvent simulates the full real-user sequence (hover, focus, key events), respects disabled elements and catches more bugs.
- Why are userEvent methods async? → They simulate a sequence of events and let React process updates between them, like real interaction.
- When do you use findBy vs waitFor? → findBy when waiting for an element to appear; waitFor for other async assertions, like a mock being called.
- How do you test a loading state and then the loaded data? → Assert the loading text with getBy right after render, then await findBy for the data (or waitForElementToBeRemoved for the spinner).
- What causes the "not wrapped in act" warning? How do you fix it? → A state update happened after the test's assertions, often from an unfinished async effect. Await the resulting UI with findBy or waitFor.
### ✍️ Practice Task
- Test a search box: type, wait for debounced results, check list.
- Test a form: submit empty, see errors; fill correctly, see success.
