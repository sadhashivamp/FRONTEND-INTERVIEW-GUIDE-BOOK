## Pseudo-classes, Pseudo-elements & CSS Variables
Pseudo-classes and pseudo-elements let us style states and parts of elements without extra classes or HTML. CSS variables let us reuse values and build themes.
---
### 🔹 Pseudo-class ⭐
> A pseudo-class selects an element when it is in a special state or position, written with one colon, like :hover, :focus or :first-child.
```css
button:hover { background: #1d4ed8; }
input:focus { outline: 2px solid #2563eb; }
button:disabled { opacity: .5; cursor: not-allowed; }
a:visited { color: purple; }
input:invalid { border-color: red; }
```
---
### 🔹 Structural Pseudo-classes
```css
li:first-child {}
li:last-child {}
li:nth-child(2) {}    /* 2nd item */
li:nth-child(odd) {}  /* 1, 3, 5... (zebra rows) */
li:nth-child(3n) {}   /* every 3rd */
p:not(.intro) {}      /* all p except .intro */
```
---
### 🔹 :focus vs :focus-visible
> :focus applies whenever an element has focus (even mouse clicks). :focus-visible applies only when the browser decides focus should be shown, usually for keyboard users. Use :focus-visible for nicer, accessible focus rings.
---
### 🔹 Modern Selectors :is(), :where(), :has() 🆕
> :is() groups selectors (takes the highest specificity inside). :where() does the same with zero specificity. :has() is a parent selector: it selects an element that contains something.
```css
:is(h1, h2, h3) { line-height: 1.2; }
.card:has(img) { padding: 0; } /* card that contains an image */
form:has(input:invalid) button { opacity: .5; }
```
---
### 🔹 Pseudo-element ⭐
> A pseudo-element styles a specific part of an element or inserts generated content, written with two colons, like ::before, ::after, ::placeholder or ::first-letter.
```css
.required::after { content: " *"; color: red; }
.badge::before { content: "NEW"; margin-right: 4px; }
input::placeholder { color: #9ca3af; }
p::first-letter { font-size: 2rem; }
::selection { background: yellow; }
```
- ::before and ::after need the content property to appear.
---
### ⚖️ Pseudo-class vs Pseudo-element
| | Pseudo-class | Pseudo-element |
| Syntax | :hover | ::before |
| Selects | Element in a state | Part of an element |
| Example | :focus, :nth-child | ::after, ::placeholder |
---
### 🔹 CSS Variables (Custom Properties) ⭐
> CSS variables are custom properties that store values we can reuse with var(). They follow the cascade, can be changed at runtime with JavaScript, and are perfect for themes.
```css
:root {
  --primary: #2563eb;
  --radius: 8px;
  --space: 16px;
}
.button {
  background: var(--primary);
  border-radius: var(--radius);
  padding: var(--space);
  color: var(--text, #fff); /* fallback value */
}
```
---
### 🔹 Dark Mode with Variables
```css
:root { --bg: #ffffff; --text: #111827; }
[data-theme="dark"] { --bg: #111827; --text: #f9fafb; }
body { background: var(--bg); color: var(--text); }

@media (prefers-color-scheme: dark) {
  :root { --bg: #111827; --text: #f9fafb; }
}
```
```js
document.documentElement.dataset.theme = "dark";
document.documentElement.style.setProperty("--primary", "#16a34a");
```
---
### 🔹 CSS Variables vs Sass Variables
> Sass variables are replaced at build time and cannot change in the browser. CSS variables live in the browser, can change at runtime, and inherit through the DOM.
---
### 🎯 Interview Questions
- Difference between pseudo-class and pseudo-element? → A pseudo-class (:hover) targets an element in a state; a pseudo-element (::before) targets a part of an element or adds generated content.
- What does ::before need to show up? → A content property, even content: "".
- What is :nth-child(odd) used for? → Selecting every odd child, e.g. zebra-striped rows.
- What does :has() do? → Selects an element based on what it contains; a parent selector.
- What are CSS variables? How are they different from Sass variables? → Custom properties used with var(); they exist at runtime, cascade and can change with JavaScript, while Sass variables are compiled away.
- How would you implement dark mode? → Define colors as CSS variables, override them under [data-theme="dark"] or prefers-color-scheme, and toggle the attribute with JavaScript.
### ✍️ Practice Task
- Create a zebra-striped table using :nth-child.
- Build a light/dark theme toggle using CSS variables and a data-theme attribute.
