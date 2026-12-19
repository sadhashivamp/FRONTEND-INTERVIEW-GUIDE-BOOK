## Project Structure & Best Practices
Senior interviews often ask "How would you structure a large React app?" or "What are your React best practices?". This topic gives clear, practical answers you can explain with confidence.
---
### 🔹 Feature-Based Folder Structure ⭐
> Group code by feature (cart, products, auth) instead of by file type (all components in one folder, all hooks in another). Everything a feature needs lives together, so features are easy to find, change and delete. Shared, generic pieces go in a shared folder.
```text
src/
  app/            → providers, router, store setup
  features/
    cart/
      components/ CartItem.tsx, CartSummary.tsx
      hooks/      useCart.ts
      api/        cartApi.ts
      cartSlice.ts
      index.ts    → public exports of the feature
    products/
    auth/
  shared/
    components/   Button, Modal, Spinner
    hooks/        useDebounce.ts
    utils/        formatPrice.ts
  pages/          → route-level components
```
---
### 🔹 Where Should State Live? ⭐
| Kind of state | Where to keep it |
| Used by one component | useState / useReducer in that component |
| Shared by a few siblings | Lift it to the closest common parent |
| App-wide, rarely changes (theme, user, locale) | Context |
| App-wide, changes often (cart, complex UI state) | Redux Toolkit or Zustand |
| Data from the server | React Query / RTK Query |
| Shareable page state (filters, tabs, page number) | The URL (useSearchParams) |
| Form fields | Local state or React Hook Form |
---
### 🔹 Component Design Principles
- One job per component; split when a file grows past a screen or two
- Keep components pure; side effects go in handlers or effects
- Prefer composition (children, slots) over long lists of boolean props
- Derive values during render instead of duplicating them in state
- Extract reusable logic into custom hooks, not into deeply nested components
- Name handlers handleX and callback props onX (onSave → handleSave)
---
### 🔹 Environment Variables
> Bundlers expose only variables with a public prefix to the browser: VITE_ in Vite, NEXT_PUBLIC_ in Next.js. Anything sent to the browser is public, so never put secret keys in frontend env variables; keep them on the server.
```jsx
// .env
VITE_API_URL=https://api.example.com

// code
const api = import.meta.env.VITE_API_URL;
```
---
### 🔹 Styling Options
| Approach | Pros | Watch out for |
| CSS Modules | Scoped class names, plain CSS | Separate files to maintain |
| Tailwind CSS | Fast to build, consistent design tokens | Long class lists |
| CSS-in-JS (styled-components, Emotion) | Styles next to logic, dynamic props | Runtime cost, SSR setup |
| Component libraries (MUI, shadcn/ui) | Ready accessible components | Bundle size, customization limits |
```jsx
// Conditional classes with clsx
<button className={clsx("btn", isActive && "btn--active", size === "lg" && "btn--lg")} />
```
---
### 🔹 Security in React
- JSX escapes text by default; avoid dangerouslySetInnerHTML, or sanitize with DOMPurify first
- Validate URLs from users: an href like "javascript:..." can run code
- Don't store long-lived tokens in localStorage if you can use HttpOnly cookies
- Never put secrets in frontend env variables or the bundle
---
### 🔹 Accessibility Basics
- Use real elements: button for actions, a for navigation, label for inputs
- Every image needs alt text (alt="" for decorative images)
- Everything works with the keyboard; focus is visible and moves into modals and back out
- Use aria-* attributes (aria-expanded, aria-label) only when native HTML can't express it
- Test with a screen reader and tools like axe DevTools or eslint-plugin-jsx-a11y
---
### 🔹 Code Quality Tooling
- TypeScript for props, state and API data
- ESLint with eslint-plugin-react-hooks (catches missing dependencies)
- Prettier for formatting, run automatically before commit (Husky + lint-staged)
- Tests with Vitest/Jest + React Testing Library, and Playwright/Cypress for key user flows
- Absolute imports (@/features/cart) instead of ../../../
---
### 🔹 Error & Loading States
> Every async UI needs three states besides success: loading, error and empty. Use Suspense and Error Boundaries at route or section level so one failing widget doesn't break the whole page.
---
### 🎯 Interview Questions
- How would you structure a large React app? → Feature-based folders (each feature owns its components, hooks, API and state), a shared folder for generic UI and utilities, and an app folder for providers and routing.
- Where would you keep different kinds of state? → Local state first; lift it when siblings need it; Context for rarely changing globals; Redux/Zustand for frequently changing global state; React Query for server data; the URL for shareable filters.
- Why should page filters often live in the URL? → The page can then be bookmarked, shared and refreshed without losing the user's filters, and Back/Forward work as expected.
- Are environment variables in a React app secret? → No. Anything prefixed VITE_ or NEXT_PUBLIC_ ends up in the browser bundle; secrets must stay on the server.
- How do you prevent XSS in React? → Rely on JSX escaping, avoid dangerouslySetInnerHTML (or sanitize with DOMPurify), and validate user-provided URLs.
- What are your React best practices? → Small pure components, composition over configuration, derived values instead of duplicate state, custom hooks for logic, TypeScript, the hooks ESLint rules, and tests for important flows.
### ✍️ Practice Task
- Reorganize one of your projects (like PPS Store) into feature folders.
- Move the product filters into the URL with useSearchParams.
- Run axe DevTools on your app and fix the top three issues.
