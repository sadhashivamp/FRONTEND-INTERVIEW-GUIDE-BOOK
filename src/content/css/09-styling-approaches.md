## Styling Approaches: Tailwind, Sass, CSS Modules & CSS-in-JS
In real React projects we rarely write one big global CSS file. Teams use tools that keep styles organized, scoped and reusable.
---
### 🔹 The Problem with Global CSS
> In plain CSS every class is global, so two components using .title can override each other. As the app grows, styles become hard to maintain. Styling approaches solve this with naming rules, scoping or utility classes.
---
### 🔹 BEM Naming
> BEM (Block__Element--Modifier) is a naming convention that makes class names unique and readable.
```css
.card {}           /* Block */
.card__title {}    /* Element */
.card--featured {} /* Modifier */
```
---
### 🔹 Sass / SCSS
> Sass is a CSS preprocessor that adds variables, nesting, mixins, partials and functions. SCSS files are compiled into normal CSS.
```css
$primary: #2563eb;

@mixin flex-center { display: flex; justify-content: center; align-items: center; }

.card {
  padding: 16px;
  &__title { color: $primary; }
  &:hover { box-shadow: 0 4px 12px rgba(0,0,0,.1); }
  .actions { @include flex-center; }
}
```
---
### 🔹 CSS Modules ⭐
> CSS Modules are normal CSS files where class names are scoped locally to the component that imports them. The build tool turns .title into a unique name like Card_title__x7a2, so there are no conflicts.
```jsx
// Card.module.css → .title { color: red; }
import styles from "./Card.module.css";
export const Card = () => <h2 className={styles.title}>Shoes</h2>;
```
---
### 🔹 Tailwind CSS ⭐
> Tailwind is a utility-first CSS framework. Instead of writing custom CSS, we apply small single-purpose classes directly in the markup. Unused classes are removed at build time, so the final CSS is small.
```jsx
<button className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 md:px-6">
  Add to cart
</button>
```
- Responsive prefixes: sm:, md:, lg:, xl: (mobile-first)
- States: hover:, focus:, disabled:, dark:
- Customize colors/spacing in the Tailwind config
- Combine conditional classes with clsx / tailwind-merge
---
### 🔹 CSS-in-JS (styled-components / Emotion)
> CSS-in-JS lets us write CSS inside JavaScript files, scoped to the component, with styles that can change based on props. MUI uses Emotion internally.
```jsx
import styled from "styled-components";
const Button = styled.button`
  padding: 8px 16px;
  background: ${(p) => (p.primary ? "#2563eb" : "#e5e7eb")};
`;
```
---
### 🔹 Component Libraries (Material UI)
> MUI provides ready-made React components (Button, Dialog, DataGrid) with a theme system. Styles are customized with the sx prop, styled() or theme overrides.
```jsx
<Button variant="contained" sx={{ mt: 2, borderRadius: 2 }}>Save</Button>
```
---
### ⚖️ Comparison
| | Plain CSS | Sass | CSS Modules | Tailwind | CSS-in-JS |
| Scoped | ❌ | ❌ | ✅ | ✅ (no custom classes) | ✅ |
| Dynamic by props | ❌ | ❌ | ❌ | Via class logic | ✅ |
| Runtime cost | None | None | None | None | Some |
| Learning curve | Low | Low | Low | Medium | Medium |
---
### 🎯 Interview Questions
- What problems do CSS Modules solve? → Global class-name collisions: each component's class names are made unique at build time.
- What is utility-first CSS? Pros and cons of Tailwind? → Styling with small single-purpose classes in markup. Pros: fast, consistent, tiny final CSS. Cons: long class lists and a learning curve.
- What does Sass add on top of CSS? → Variables, nesting, mixins, partials and functions, compiled to plain CSS.
- What is CSS-in-JS? What is its downside? → Writing scoped, prop-driven styles in JavaScript; the downsides are runtime cost and extra SSR setup.
- What is BEM? → A Block__Element--Modifier naming convention that keeps class names unique and readable.
- How do you customize MUI components? → With the sx prop, styled(), or theme overrides in createTheme.
### ✍️ Practice Task
- Build the same product card with CSS Modules and with Tailwind, and compare.
- Create a theme with a primary color in Tailwind config.
