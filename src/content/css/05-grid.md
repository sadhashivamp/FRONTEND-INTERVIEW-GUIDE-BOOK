## CSS Grid
CSS Grid is a two-dimensional layout system. It controls rows and columns at the same time, which makes full page layouts and card galleries easy.
---
### 🔹 CSS Grid ⭐
> CSS Grid is a two-dimensional layout model that divides a container into rows and columns, and lets us place child items into those cells or areas precisely.
```css
.container {
  display: grid;
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  gap: 16px;
}
```
---
### 🔹 fr Unit
> fr (fraction) means one part of the free space left in the grid container.
```css
grid-template-columns: 1fr 2fr; /* second column is twice as wide */
```
---
### 🔹 repeat(), minmax(), auto-fit & auto-fill ⭐
> repeat() avoids repeating values. minmax() sets a min and max size for tracks. auto-fit / auto-fill create as many columns as fit, making responsive grids without media queries.
```css
grid-template-columns: repeat(4, 1fr);
grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
```
- auto-fit → stretches items to fill the row when there are few items
- auto-fill → keeps empty column tracks, items don't stretch beyond
---
### 🔹 Placing Items (lines & span)
> Grid lines are numbered from 1. We can place items by line numbers or make them span multiple tracks.
```css
.hero   { grid-column: 1 / -1; } /* full width */
.banner { grid-column: span 2; } /* 2 columns */
.side   { grid-row: 1 / 3; }     /* rows 1 to 3 */
```
---
### 🔹 grid-template-areas ⭐
> grid-template-areas lets us name layout areas and build the layout visually.
```css
.page {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  min-height: 100vh;
}
header { grid-area: header; }
aside  { grid-area: sidebar; }
main   { grid-area: main; }
footer { grid-area: footer; }

@media (max-width: 768px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas: "header" "main" "sidebar" "footer";
  }
}
```
---
### 🔹 Alignment in Grid
- justify-items → align items horizontally inside their cells
- align-items → align items vertically inside their cells
- place-items: center → both at once (easy centering)
- justify-content / align-content → align the whole grid inside the container
- justify-self / align-self → align one item
---
### 🔹 Implicit vs Explicit Grid
> The explicit grid is what we define with grid-template-*. If there are more items, the browser creates extra tracks automatically (implicit grid), sized with grid-auto-rows / grid-auto-columns.
```css
grid-auto-rows: minmax(150px, auto);
```
---
### ⚖️ Flexbox vs Grid ⭐
| | Flexbox | Grid |
| Dimensions | 1D (row or column) | 2D (rows and columns) |
| Driven by | Content size | Layout structure |
| Best for | Navbars, buttons, alignment in a line | Page layouts, galleries, dashboards |
- Use both together: Grid for the page, Flexbox inside components.
---
### 🎯 Interview Questions
- What is CSS Grid? How is it different from Flexbox? → A two-dimensional layout system for rows and columns together; Flexbox handles one direction at a time.
- What is the fr unit? → One fraction of the free space in the grid container.
- Difference between auto-fit and auto-fill? → auto-fit collapses empty tracks so items stretch to fill the row; auto-fill keeps the empty tracks.
- What is grid-template-areas? → A way to name areas of the grid and lay them out visually with strings.
- How do you make an item span the full width? → grid-column: 1 / -1;
- How do you center with grid? → display: grid; place-items: center;
### ✍️ Practice Task
- Build a dashboard layout (header, sidebar, main, footer) with grid-template-areas.
- Build a responsive product gallery with repeat(auto-fit, minmax()).
