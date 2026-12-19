## Display & Positioning
display decides how an element takes part in the layout. position decides where an element is placed and whether it stays in the normal flow.
---
### 🔹 display
> The display property defines how an element is shown and how it lays out its children: block, inline, inline-block, flex, grid or none.
- block → new line, full width, width/height allowed
- inline → same line, content width, no width/height, no vertical margin
- inline-block → same line, but width/height/padding work
- flex / grid → turns the element into a layout container
- none → removed from the page and layout
---
### ⚖️ display none vs visibility hidden vs opacity 0 ⭐
| | Takes space | Visible | Clickable | Screen reader |
| display: none | ❌ | ❌ | ❌ | ❌ |
| visibility: hidden | ✅ | ❌ | ❌ | ❌ |
| opacity: 0 | ✅ | ❌ | ✅ | ✅ |
---
### 🔹 position ⭐
> The position property decides how an element is placed. With any value other than static, we can use top, right, bottom and left.
```css
.static   { position: static; }   /* default, normal flow */
.relative { position: relative; top: 10px; } /* moved from its normal place, space kept */
.absolute { position: absolute; top: 0; right: 0; } /* out of flow */
.fixed    { position: fixed; bottom: 20px; right: 20px; } /* stuck to viewport */
.sticky   { position: sticky; top: 0; } /* normal until scroll point, then sticks */
```
---
### 🔹 Position Values Explained
- static → default; top/left/z-index don't work
- relative → stays in flow; moves visually; becomes the reference for absolute children
- absolute → removed from flow; positioned relative to the nearest ancestor that is not static (else the page)
- fixed → removed from flow; positioned relative to the viewport; stays on scroll (except inside a transformed parent)
- sticky → relative until the scroll reaches the top value, then sticks inside its parent
---
### 🔹 Badge on a Card (relative + absolute)
```css
.card { position: relative; }
.card .badge { position: absolute; top: 8px; right: 8px; }
```
---
### 🔹 z-index & Stacking Context ⭐
> z-index sets which positioned element appears in front (higher number = in front). It works on positioned, flex and grid items. A stacking context is an isolated layer group: a child can never appear above something outside its parent's stacking context, even with z-index 9999.
- New stacking contexts are created by: position + z-index, opacity < 1, transform, filter, position: fixed/sticky, isolation: isolate
---
### 🔹 overflow
> overflow controls what happens when content is bigger than its box: visible (default), hidden, scroll, auto.
```css
.list { max-height: 300px; overflow-y: auto; }
.text { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
```
---
### 🔹 float (Old Layout)
> float moves an element to the left or right and lets text wrap around it. It was used for layouts before flex/grid. Clear floats with clear: both or display: flow-root on the parent.
---
### 🎯 Interview Questions
- Difference between relative, absolute, fixed and sticky? ⭐ → relative moves from its normal spot and keeps its space; absolute leaves the flow and is placed against the nearest positioned ancestor; fixed is placed against the viewport; sticky acts relative until a scroll threshold, then sticks.
- An absolute element is positioned relative to what? → Its nearest ancestor whose position is not static; if none, the initial containing block (the page).
- Difference between display: none, visibility: hidden and opacity: 0? → none removes it from layout; hidden keeps its space but hides it; opacity 0 keeps space and is still clickable and read by screen readers.
- Why is my z-index not working? → The element isn't positioned (or a flex/grid item), or it's trapped inside a parent's stacking context.
- Difference between inline and inline-block? → Both sit on the same line, but inline-block accepts width, height and vertical padding/margin.
- How do you truncate text with ellipsis? → white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
### ✍️ Practice Task
- Build a sticky header and a fixed "Back to top" button.
- Add a "SALE" badge to the corner of a product card.
