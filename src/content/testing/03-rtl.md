## React Testing Library (RTL) ⭐
React Testing Library renders components in a fake DOM (jsdom) and lets us find elements the way a user would: by role, label and visible text.
---
### 🔹 React Testing Library
> React Testing Library is a lightweight library for testing React components by interacting with them like a real user. It encourages testing behavior (what the user sees and does) instead of implementation details (state, props, internal methods).
- Guiding principle: the more your tests resemble the way your software is used, the more confidence they give you.
---
### 🔹 Setup
```bash
npm install -D @testing-library/react @testing-library/jest-dom @testing-library/user-event jest jest-environment-jsdom
```
```js
// jest.setup.js
import "@testing-library/jest-dom"; // adds toBeInTheDocument, toHaveValue...
```
---
### 🔹 render & screen
> render() mounts the component into a test DOM. screen gives queries that search the whole document.
```jsx
import { render, screen } from "@testing-library/react";
import Greeting from "./Greeting";

test("shows greeting", () => {
  render(<Greeting name="Chinna" />);
  expect(screen.getByText("Hello, Chinna")).toBeInTheDocument();
});
```
---
### 🔹 Query Types ⭐
| Query | No match | 1 match | Many | Async |
| getBy | ❌ Throws | Returns | Throws | No |
| queryBy | Returns null | Returns | Throws | No |
| findBy | ❌ Rejects | Resolves | Rejects | ✅ Waits |
| getAllBy / queryAllBy / findAllBy | Same rules | Return arrays | Return arrays | findAll waits |
- getBy → element must be there
- queryBy → to check something is NOT there: expect(screen.queryByText("Error")).not.toBeInTheDocument()
- findBy → element appears later (API, setTimeout)
---
### 🔹 Query Priority ⭐
1. getByRole → getByRole("button", { name: /add to cart/i }) (best, accessible)
1. getByLabelText → form fields
1. getByPlaceholderText
1. getByText → non-interactive text
1. getByDisplayValue → current input value
1. getByAltText / getByTitle
1. getByTestId → last option (data-testid)
---
### 🔹 jest-dom Matchers
```js
expect(el).toBeInTheDocument();
expect(el).toBeVisible();
expect(button).toBeDisabled();
expect(input).toHaveValue("abc");
expect(el).toHaveTextContent(/total/i);
expect(el).toHaveClass("active");
expect(checkbox).toBeChecked();
expect(link).toHaveAttribute("href", "/cart");
```
---
### 🔹 Example: Counter Component
```jsx
test("increments count", async () => {
  const user = userEvent.setup();
  render(<Counter />);
  expect(screen.getByText("Count: 0")).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /increment/i }));
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});
```
---
### 🔹 within & Debugging
```js
const card = screen.getByRole("article", { name: /shoes/i });
within(card).getByRole("button", { name: /add/i });

screen.debug(); // prints the DOM
screen.logTestingPlaygroundURL();
```
---
### 🔹 Enzyme vs RTL
> Enzyme tested components by inspecting internal state and instances (shallow rendering). It is outdated and doesn't support modern React. RTL tests real DOM output like users see it.
---
### 🎯 Interview Questions
- What is React Testing Library? What is its philosophy? → A library for testing components through the DOM like a user would. Test behavior, not implementation details, so refactors don't break tests.
- Difference between getBy, queryBy and findBy? ⭐ → getBy throws if not found; queryBy returns null (for asserting absence); findBy returns a promise that waits for the element to appear.
- Which query should you prefer and why? → getByRole with a name, because it matches how users and assistive tech find elements and checks accessibility too. data-testid is the last resort.
- What does jest-dom add? → DOM matchers like toBeInTheDocument, toBeDisabled, toHaveValue, toHaveTextContent and toBeChecked.
- How do you check an element is NOT present? → expect(screen.queryByText("Error")).not.toBeInTheDocument().
- Why RTL over Enzyme? → Enzyme tests internals and doesn't support modern React (hooks, React 18); RTL tests real DOM behavior and is the recommended tool.
### ✍️ Practice Task
- Test a ProductCard: title, price and disabled "Add" when out of stock.
- Rewrite a getByTestId test using getByRole.
