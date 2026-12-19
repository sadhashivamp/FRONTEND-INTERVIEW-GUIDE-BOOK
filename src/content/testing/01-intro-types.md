## Testing Introduction & Types of Tests
Testing means writing code that automatically checks that our app works as expected. It catches bugs before users do and lets us change code without fear.
---
### 🔹 Software Testing
> Software testing is the process of checking that an application behaves as expected. Automated tests are code that runs our code with known inputs and verifies the outputs, so problems are found quickly every time the code changes.
---
### 🔹 Why Write Tests?
- Catch bugs early, before production
- Refactor and upgrade libraries with confidence
- Tests act as living documentation of how code should behave
- Run automatically in CI on every pull request
- Required in most product companies (coverage gates)
---
### 🔹 Unit Test ⭐
> A unit test checks the smallest testable piece of code (a function, a reducer, a hook, or a single component) in isolation, with dependencies mocked. Unit tests are fast and pinpoint exactly what broke.
```js
expect(calculateTotal([{ price: 100, qty: 2 }])).toBe(200);
```
---
### 🔹 Integration Test ⭐
> An integration test checks that several units work correctly together, for example a form component + validation + Redux store + mocked API. In React, most valuable tests are integration-style RTL tests.
---
### 🔹 End-to-End (E2E) Test ⭐
> An E2E test runs the real application in a real browser and tests a complete user journey from start to finish (login → search → add to cart → checkout). Tools: Playwright, Cypress.
---
### 🔹 Other Types
- Static testing → TypeScript and ESLint catch errors without running code
- Snapshot testing → compares rendered output with a saved snapshot
- Visual regression → compares screenshots (Chromatic, Percy)
- Accessibility testing → jest-axe, Lighthouse
- Performance testing → Lighthouse, Web Vitals
- Manual / UAT → humans testing before release
---
### ⚖️ Comparison
| | Unit | Integration | E2E |
| Scope | One function/component | Several parts together | Whole app in browser |
| Speed | Very fast | Fast | Slow |
| Confidence | Low–Medium | High | Highest |
| Tools | Jest / Vitest | Jest + RTL + MSW | Playwright / Cypress |
| Cost to maintain | Low | Medium | High |
---
### 🔹 Frontend Testing Stack
- Test runner → Jest or Vitest
- Component testing → React Testing Library + user-event + jest-dom
- API mocking → MSW (Mock Service Worker)
- E2E → Playwright or Cypress
- CI → GitHub Actions running npm test on each PR
---
### 🔹 Manual vs Automated Testing
> Manual testing is done by people clicking through the app; it is slow and repeated every release. Automated tests are written once and run in seconds every time code changes.
---
### 🎯 Interview Questions
- Why do we write tests? → To catch bugs early, refactor safely, document expected behavior and block broken code in CI.
- Difference between unit, integration and E2E tests? ⭐ → Unit tests check one piece in isolation; integration tests check several pieces working together; E2E tests run the full app in a real browser through a user journey.
- Which tools do you use for frontend testing? → Jest or Vitest as runner, React Testing Library with user-event and jest-dom, MSW for API mocks, and Playwright or Cypress for E2E.
- What is static testing? → Catching errors without running code, using TypeScript and ESLint.
- Which type of test gives the most value for React apps and why? → Integration-style RTL tests: they render real component trees and test user behavior, giving high confidence at reasonable speed.
- How are tests run in CI? → A workflow (e.g. GitHub Actions) installs dependencies and runs npm test (often with coverage) on every push or PR, blocking merge if they fail.
### ✍️ Practice Task
- Set up Jest + RTL (or Vitest) in PPS Store and write your first test.
- List 5 features of PPS Store and decide unit vs integration vs E2E for each.
