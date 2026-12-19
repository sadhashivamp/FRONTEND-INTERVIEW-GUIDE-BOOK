## Top CSS Interview Questions
The most asked CSS questions in frontend interviews, with short and clear answers. Say the answer out loud first, then tap Show answer.
---
### 🎯 Interview Questions
- What is the CSS box model? ⭐ → Every element is a box made of content, padding, border and margin. box-sizing: border-box makes width include padding and border.
- What is specificity? How is it calculated? ⭐ → It decides which rule wins when rules conflict. Order: inline styles > id > class / attribute / pseudo-class > element / pseudo-element. !important overrides all (avoid it).
- Difference between position relative, absolute, fixed and sticky? ⭐ → relative moves from its normal place and stays in flow. absolute is removed from flow and positioned relative to the nearest positioned ancestor. fixed is relative to the viewport. sticky acts relative until a scroll point, then sticks.
- Flexbox vs Grid? ⭐ → Flexbox is one-dimensional (row or column), good for aligning items in a line. Grid is two-dimensional (rows and columns), good for page layouts.
- How do you center a div? ⭐ → display: flex with justify-content: center and align-items: center, or display: grid with place-items: center on the parent.
- Difference between display none, visibility hidden and opacity 0? → display: none removes the element from layout. visibility: hidden hides it but keeps its space. opacity: 0 makes it invisible but it keeps space and can still be clicked.
- Difference between em, rem, %, vh and vw? → em is relative to the parent font size, rem to the root (html) font size, % to the parent size, vh/vw to 1% of the viewport height/width.
- What is margin collapsing? → Vertical margins of adjacent block elements combine into one margin (the bigger one) instead of adding up. It does not happen in flex or grid containers.
- What is z-index and stacking context? → z-index controls which positioned element appears on top. A stacking context is a separate layer group (created by position + z-index, opacity < 1, transform, etc.); z-index only compares elements inside the same context.
- Pseudo-class vs pseudo-element? → A pseudo-class (:hover, :focus, :nth-child) styles an element in a special state. A pseudo-element (::before, ::after, ::placeholder) styles a specific part of an element or adds generated content.
- What is the difference between transition and animation? → transition animates between two states when a property changes (e.g. on hover). animation uses @keyframes, can have many steps, can loop and run automatically.
- Mobile-first vs desktop-first? → Mobile-first writes base styles for small screens and uses min-width media queries for larger screens. It is the recommended approach.
- What are CSS variables? → Custom properties (--primary: #2563eb) that store reusable values, used with var(--primary). They work at runtime and can be changed with JavaScript (good for themes).
- Which CSS properties are cheap to animate? → transform and opacity, because they run on the GPU compositor and don't trigger layout or paint.
- What is BEM? → BEM (Block__Element--Modifier) is a class naming convention that keeps CSS predictable: .card, .card__title, .card--featured.
- Tailwind vs CSS Modules vs styled-components? → Tailwind uses utility classes in markup, CSS Modules scope normal CSS per component, styled-components writes CSS inside JS. All avoid global class name conflicts.
- What is a BFC (Block Formatting Context)? → A layout region where floats are contained and margins don't collapse with outside elements. Created by overflow: hidden/auto, display: flow-root, flex/grid items, etc.
- What is the cascade? → It decides which style applies using importance (!important), origin, specificity, and source order (the later rule wins).
### ✍️ Practice Task
- Answer all 18 questions out loud without looking.
- Center a div in 4 different ways.
