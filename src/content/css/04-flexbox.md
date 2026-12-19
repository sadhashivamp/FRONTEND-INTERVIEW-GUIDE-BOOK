## Flexbox ⭐
Flexbox is the most used CSS layout tool in daily frontend work. It arranges items in one direction (a row or a column) and makes alignment and spacing easy.
---
### 🔹 Flexbox
> Flexbox (Flexible Box Layout) is a one-dimensional layout model that arranges child items in a row or a column, and controls their alignment, spacing, order and how they grow or shrink to fill the space.
```css
.container { display: flex; }
```
---
### 🔹 Main Axis & Cross Axis
> The main axis is the direction set by flex-direction (row = horizontal, column = vertical). The cross axis is perpendicular to it. justify-content works on the main axis and align-items on the cross axis.
---
### 🔹 Container Properties
```css
.container {
  display: flex;
  flex-direction: row;            /* row | row-reverse | column | column-reverse */
  justify-content: space-between; /* flex-start | center | flex-end | space-around | space-evenly */
  align-items: center;            /* stretch (default) | flex-start | center | flex-end | baseline */
  flex-wrap: wrap;                /* nowrap (default) | wrap */
  gap: 16px;                      /* space between items */
  align-content: flex-start;      /* aligns wrapped lines */
}
```
---
### 🔹 Item Properties
```css
.item {
  flex-grow: 1;         /* how much it grows to fill free space */
  flex-shrink: 0;       /* 0 = don't shrink */
  flex-basis: 200px;    /* starting size before grow/shrink */
  order: 2;             /* visual order */
  align-self: flex-end; /* override align-items for this item */
}
.item { flex: 1; } /* shorthand: grow 1, shrink 1, basis 0% */
```
---
### 🔹 flex: 1 vs flex: auto vs flex: none ⭐
- flex: 1 → 1 1 0% → items share space equally, ignoring content size
- flex: auto → 1 1 auto → items grow/shrink but start from their content size
- flex: none → 0 0 auto → fixed size, no grow or shrink
---
### 🔹 Common Patterns
```css
/* Center anything */
.center { display: flex; justify-content: center; align-items: center; }

/* Navbar: logo left, links right */
.nav { display: flex; justify-content: space-between; align-items: center; }

/* Push last item to the right */
.toolbar .logout { margin-left: auto; }

/* Sticky footer */
body { display: flex; flex-direction: column; min-height: 100vh; }
main { flex: 1; }

/* Wrapping cards */
.cards { display: flex; flex-wrap: wrap; gap: 16px; }
.cards > * { flex: 1 1 250px; }
```
---
### 🔹 Common Mistakes
- Text overflowing in a flex item → add min-width: 0 to the item
- justify-content not working in a column → remember the axes swap in column direction
- Using margins for spacing → prefer gap
---
### 🎯 Interview Questions
- What is Flexbox? When would you use it instead of Grid? → A one-dimensional layout for a row or a column. Use it for components like navbars, toolbars and aligning items in a line; Grid for two-dimensional page layouts.
- What are the main axis and cross axis? → The main axis follows flex-direction; the cross axis is perpendicular to it.
- Difference between justify-content and align-items? → justify-content aligns items along the main axis; align-items along the cross axis.
- What does flex: 1 mean? → flex-grow 1, flex-shrink 1, flex-basis 0%: the item takes an equal share of the free space.
- How do you push one item to the end of a flex row? → Give it margin-left: auto.
- How do you create a sticky footer with flexbox? → Make body a column flex container with min-height: 100vh and give main flex: 1.
### ✍️ Practice Task
- Play Flexbox Froggy (flexboxfroggy.com).
- Build a responsive navbar and a wrapping card row with flexbox.
