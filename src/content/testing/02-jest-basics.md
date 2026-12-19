## Jest Basics ⭐
Jest is the most popular JavaScript testing framework. It finds test files, runs them, and gives us functions to describe tests and check results.
---
### 🔹 Jest
> Jest is a JavaScript testing framework (created by Meta) that provides a test runner, an assertion library (expect + matchers), mocking, snapshot testing and code coverage in one package, with almost zero configuration.
---
### 🔹 Setup & Run
```bash
npm install -D jest
npx jest              # run all tests
npx jest --watch      # re-run on file changes
npx jest cart         # run files matching "cart"
npx jest --coverage   # coverage report
```
- Test files: *.test.js, *.spec.js or inside a __tests__/ folder
- Vite projects often use Vitest (same API: describe, test, expect, vi.fn)
---
### 🔹 describe, test / it, expect ⭐
> describe groups related tests. test (or it) defines one test case. expect(value) creates an assertion that we complete with a matcher.
```js
// utils/price.js
export const applyDiscount = (price, percent) => price - (price * percent) / 100;

// utils/price.test.js
import { applyDiscount } from "./price";

describe("applyDiscount", () => {
  test("applies 10% discount", () => {
    expect(applyDiscount(1000, 10)).toBe(900);
  });
  it("returns same price for 0%", () => {
    expect(applyDiscount(500, 0)).toBe(500);
  });
});
```
---
### 🔹 Common Matchers
```js
expect(2 + 2).toBe(4);                 // strict equality (===), primitives
expect({ a: 1 }).toEqual({ a: 1 });    // deep equality (objects/arrays)
expect(value).toBeTruthy(); expect(value).toBeFalsy();
expect(value).toBeNull(); expect(value).toBeUndefined(); expect(value).toBeDefined();
expect(0.1 + 0.2).toBeCloseTo(0.3);
expect(10).toBeGreaterThan(5);
expect("Hello World").toMatch(/world/i);
expect([1, 2, 3]).toContain(2);
expect(arr).toHaveLength(3);
expect(obj).toHaveProperty("name", "A");
expect(() => fn()).toThrow("Invalid");
expect(value).not.toBe(5);             // negation
```
---
### 🔹 toBe vs toEqual ⭐
> toBe checks strict equality (===), so two different objects with the same content fail. toEqual checks the values recursively (deep equality). Use toBe for primitives, toEqual for objects/arrays.
---
### 🔹 Setup & Teardown Hooks
```js
beforeAll(() => {});   // once before all tests in the file/describe
beforeEach(() => {});  // before every test (reset data, clear mocks)
afterEach(() => {});   // after every test (cleanup)
afterAll(() => {});    // once after all tests
```
---
### 🔹 Testing Async Code
```js
test("fetches user", async () => {
  const user = await getUser(1);
  expect(user.name).toBe("Chinna");
});

test("rejects on error", async () => {
  await expect(getUser(-1)).rejects.toThrow("Not found");
});
```
---
### 🔹 Skip, Focus & test.each
```js
test.skip("not ready", () => {});
test.only("run only this", () => {});
test.todo("write test for coupon");
test.each([[1, 1, 2], [2, 3, 5]])("add(%i, %i) = %i", (a, b, sum) => {
  expect(a + b).toBe(sum);
});
```
---
### 🎯 Interview Questions
- What is Jest? What does it include? → A JavaScript testing framework with a test runner, expect and matchers, mocking, snapshots and coverage in one package.
- Difference between describe, test and it? → describe groups tests; test and it are the same function and define a single test case.
- Difference between toBe and toEqual? ⭐ → toBe uses === (same reference for objects); toEqual compares values deeply.
- What are beforeEach / afterEach used for? → Running setup and cleanup around every test, like resetting data or clearing mocks, so tests stay independent.
- How do you test async functions and promise rejections? → Make the test async and await the call; for rejections use await expect(promise).rejects.toThrow().
- What is test.each? → A way to run the same test with a table of inputs and expected outputs.
### ✍️ Practice Task
- Write tests for cart utils: calculateTotal, applyCoupon, formatPrice.
- Use test.each for 5 discount cases.
