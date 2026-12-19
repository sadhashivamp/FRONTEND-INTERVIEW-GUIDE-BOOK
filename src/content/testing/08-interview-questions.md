## Top Testing Interview Questions
The most asked Jest and React Testing Library questions, with short and clear answers. Say the answer out loud first, then tap Show answer.
---
### 🎯 Interview Questions
- Why do we write tests? → To catch bugs early, refactor safely, document expected behavior, and ship with confidence. Tests run automatically in CI on every PR.
- Unit vs integration vs end-to-end tests? ⭐ → Unit tests check one small piece (function/component) in isolation. Integration tests check several pieces working together. E2E tests run the whole app in a real browser like a user (Cypress, Playwright).
- What is Jest? → A JavaScript testing framework that provides the test runner, assertions (expect), mocking, snapshot testing and coverage reports.
- What is React Testing Library (RTL)? Its philosophy? ⭐ → A library for testing React components the way users use them: query by role, label and text, not by implementation details like state or class names. The more your tests resemble the way your software is used, the more confidence they give you.
- getBy vs queryBy vs findBy? ⭐ → getBy throws if not found (element should exist). queryBy returns null if not found (to assert absence). findBy returns a Promise and waits for the element (async UI).
- Which query should you prefer? → getByRole first (accessible), then getByLabelText, getByPlaceholderText, getByText; getByTestId is the last option.
- fireEvent vs userEvent? → fireEvent dispatches a single DOM event. userEvent simulates full user interactions (typing fires keydown, keypress, input, keyup; clicking fires hover, mousedown, focus, click), so it is more realistic and preferred.
- How do you test async code / API calls? → Mock the API (jest.mock or MSW), then use findBy queries or waitFor to wait for the UI to update.
- jest.fn vs jest.mock vs jest.spyOn? → jest.fn creates a mock function. jest.mock replaces a whole module with mocks. jest.spyOn watches (and optionally replaces) a method on an existing object.
- What is snapshot testing? Pros and cons? → It saves the rendered output and fails if it changes. Quick to write, but large snapshots are easy to blindly update and don't test behavior.
- What is code coverage? Is 100% needed? → The percentage of statements, branches, functions and lines executed by tests. 100% is not required; focus on critical logic. Coverage shows untested code but not test quality.
- What is TDD? → Test-Driven Development: write a failing test (red), write minimum code to pass (green), then refactor.
- How do you test a component that uses Redux or Router? → Wrap it in a test Provider with a real store (configureStore) or MemoryRouter, usually via a custom render helper.
- How do you test custom hooks? → Use renderHook from React Testing Library and act() for updates.
- What is act()? → act() makes sure all state updates and effects are processed before assertions. RTL wraps render and events in act automatically.
- What is MSW? → Mock Service Worker intercepts network requests and returns mock responses, so components can be tested with real fetch calls without a real server.
- What should you NOT test? → Implementation details (internal state, private functions), third-party library internals, and styles. Test behavior and output.
- Jest vs Vitest? → Both have a similar API. Vitest is built on Vite and is faster for Vite projects; Jest is the long-time standard (used with CRA and many Next.js projects).
### ✍️ Practice Task
- Answer all 18 questions out loud without looking.
- Write tests for a Login form: render, type, submit, show error.
