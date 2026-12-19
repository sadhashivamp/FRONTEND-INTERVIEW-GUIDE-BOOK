## Testing Best Practices, Coverage & E2E
Good tests give confidence without slowing the team down. This page covers what to test, coverage, TDD and end-to-end testing.
---
### 🔹 Testing Pyramid / Trophy ⭐
> The testing pyramid suggests many fast unit tests, fewer integration tests, and very few slow end-to-end tests. The "testing trophy" (Kent C. Dodds) for frontend puts the most value in integration tests that render components together the way users use them.
```text
        /  E2E               few, slow, high confidence
      /  Integration         most value for UI
    /    Unit                many, fast
  /  Static (TS, ESLint)     catches typos and type errors
```
---
### 🔹 What to Test
- ✅ What the user sees and does (text, buttons, forms, navigation)
- ✅ Business logic (cart total, validation, reducers, utils)
- ✅ Edge cases: empty states, errors, loading, boundaries
- ❌ Implementation details (internal state names, private functions)
- ❌ Third-party library internals, CSS styles
---
### 🔹 AAA Pattern
> Structure each test as Arrange (set up data and render), Act (perform the action), Assert (check the result).
```jsx
test("adds item to cart", async () => {
  // Arrange
  renderWithProviders(<ProductCard product={shoe} />);
  // Act
  await userEvent.click(screen.getByRole("button", { name: /add to cart/i }));
  // Assert
  expect(screen.getByText(/added/i)).toBeInTheDocument();
});
```
---
### 🔹 Code Coverage ⭐
> Code coverage measures how much of the code is executed by tests: statements, branches (if/else paths), functions and lines. It helps find untested code, but high coverage does not guarantee good tests.
```bash
npx jest --coverage
```
```js
// jest.config.js
coverageThreshold: { global: { branches: 80, functions: 80, lines: 80, statements: 80 } }
```
---
### 🔹 TDD (Test-Driven Development)
> TDD is a process where we write a failing test first (Red), write the minimum code to make it pass (Green), and then improve the code while keeping tests green (Refactor).
---
### 🔹 Snapshot Testing
> A snapshot test saves the rendered output to a file and compares it on future runs. Use small, focused snapshots; review changes carefully instead of blindly running jest -u.
```jsx
const { asFragment } = render(<Badge label="New" />);
expect(asFragment()).toMatchSnapshot();
```
---
### 🔹 End-to-End (E2E) Testing ⭐
> E2E tests run the real app in a real browser and simulate full user journeys (login → add to cart → checkout). Tools: Playwright and Cypress.
```js
// Playwright
test("user can checkout", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.getByRole("link", { name: "Cart" }).click();
  await expect(page.getByText("Total")).toBeVisible();
});
```
---
### 🔹 Best Practices
- Test behavior, not implementation
- Prefer getByRole and userEvent
- One clear reason to fail per test; descriptive test names
- Keep tests independent (no shared state; reset mocks in beforeEach)
- Avoid testing with real network; use MSW
- Run tests in CI on every PR (GitHub Actions)
- Don't chase 100% coverage; cover critical paths
---
### 🎯 Interview Questions
- What is the testing pyramid / trophy? → The pyramid says many unit tests, fewer integration, few E2E. The trophy (for frontend) puts the most weight on integration tests, with static checks at the base.
- What should and shouldn't you test in a React app? → Test user-visible behavior, business logic and edge cases (loading, empty, error). Don't test internal state, private functions, library internals or CSS.
- What is code coverage? Is 100% coverage good? → The share of statements, branches, functions and lines run by tests. 100% isn't needed and doesn't prove quality; cover critical paths well.
- Explain TDD (Red-Green-Refactor). → Write a failing test, write just enough code to pass it, then clean up the code while tests stay green.
- Pros and cons of snapshot tests? → Quick to write and catch unexpected output changes, but big snapshots get blindly updated and don't test behavior.
- Difference between unit and E2E tests? Name E2E tools. → Unit tests check one piece in isolation quickly; E2E tests run the whole app in a real browser. Tools: Playwright and Cypress.
### ✍️ Practice Task
- Run coverage on PPS Store and add tests for the lowest-covered file.
- Write one Playwright test for the add-to-cart flow.
