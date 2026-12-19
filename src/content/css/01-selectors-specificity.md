## CSS Introduction, Selectors & Specificity
CSS (Cascading Style Sheets) controls how HTML looks: colors, fonts, spacing, layout and animations. Selectors choose which elements to style, and specificity decides which rule wins.
---
### 🔹 CSS ⭐
> CSS is a stylesheet language used to describe the presentation of HTML documents. It separates design from content, so the same HTML can be styled in different ways.
```css
/* selector { property: value; } */
h1 { color: #2563eb; font-size: 2rem; }
```
---
### 🔹 Ways to Add CSS
> CSS can be added inline (style attribute), internal (a style tag in head) or external (a .css file linked with link). External CSS is best: reusable and cached by the browser.
```html
<p style="color: red">Inline</p>
<style> p { color: blue; } </style>
<link rel="stylesheet" href="styles.css" />
```
---
### 🔹 Basic Selectors
```css
* {}               /* universal */
p {}               /* element / type */
.card {}           /* class */
#header {}         /* id */
[type="email"] {}  /* attribute */
h1, h2 {}          /* group */
```
---
### 🔹 Combinators
```css
.nav a {}        /* descendant: any a inside .nav */
.nav > a {}      /* child: direct children only */
h2 + p {}        /* adjacent sibling: p right after h2 */
h2 ~ p {}        /* general sibling: all p after h2 */
```
---
### 🔹 The Cascade ⭐
> The cascade is the algorithm that decides which CSS rule applies when several rules target the same element. It checks, in order: importance (!important), origin (user agent, user, author), specificity, and finally source order (the later rule wins).
---
### 🔹 Specificity ⭐
> Specificity is a score that tells the browser how specific a selector is. The more specific selector wins, no matter where it appears. It is written as (inline, ids, classes, elements).
| Selector | Specificity |
| style="..." (inline) | 1,0,0,0 |
| #header | 0,1,0,0 |
| .card, [type], :hover | 0,0,1,0 |
| div, p, ::before | 0,0,0,1 |
| *, combinators | 0,0,0,0 |
```css
#nav .link {}       /* 0,1,1,0 */
.nav .link:hover {} /* 0,0,3,0 */
ul li a {}          /* 0,0,0,3 */
/* #nav .link wins: one id beats any number of classes */
```
- !important overrides normal specificity; avoid it, as it makes CSS hard to maintain.
---
### 🔹 Inheritance
> Some properties are inherited from parent to child automatically, mostly text-related ones (color, font-family, font-size, line-height). Layout properties (margin, padding, border, width) are not inherited. We can force it with inherit, or reset with initial / unset.
---
### 🔹 Colors & Fonts
```css
color: #2563eb;  color: rgb(37 99 235);  color: hsl(221 83% 53%);
background: linear-gradient(90deg, #2563eb, #9333ea);
font-family: "Inter", system-ui, sans-serif;
font-weight: 600; line-height: 1.5;
```
---
### 🔹 CSS Reset / Normalize
> Browsers have default styles (margins on body, h1 sizes). A reset removes them, and normalize makes them consistent across browsers.
---
### 🎯 Interview Questions
- What is CSS? What are the 3 ways to add it? → A stylesheet language for presentation. Add it inline (style attribute), internally (a style tag) or externally (a linked .css file, the best option).
- What is specificity? Calculate it for #nav .item a. → A score deciding which selector wins: (inline, ids, classes, elements). #nav .item a is 0,1,1,1.
- What is the cascade? → The algorithm that picks the winning rule by importance, origin, specificity and then source order.
- Difference between descendant and child selectors? → .a .b matches .b at any depth inside .a; .a > .b matches only direct children.
- Which properties are inherited? → Mostly text properties: color, font-family, font-size, line-height. Box properties like margin, padding and border are not.
- Why should you avoid !important? → It breaks the normal specificity order, so later fixes need even more !important and the CSS becomes hard to maintain.
### ✍️ Practice Task
- Play CSS Diner (flukeout.github.io) to practice selectors.
- Write 5 conflicting rules and predict which one wins.
