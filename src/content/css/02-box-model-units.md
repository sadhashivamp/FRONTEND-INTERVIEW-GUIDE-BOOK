## Box Model & Units
Every element on a web page is a rectangular box. Understanding how that box is sized, and which units to use, is the base of every CSS layout.
---
### 🔹 Box Model ⭐
> The CSS box model describes every element as a box made of four layers: content (the text or image), padding (space inside the border), border (the edge), and margin (space outside the border, between elements).
```text
+-------------- margin --------------+
|  +----------- border -----------+  |
|  |  +-------- padding -------+  |  |
|  |  |        content         |  |  |
|  |  +------------------------+  |  |
|  +------------------------------+  |
+------------------------------------+
```
---
### 🔹 box-sizing ⭐
> box-sizing decides what width and height include. content-box (default) sets only the content size, so padding and border are added on top. border-box includes padding and border inside the width, which is easier to work with.
```css
/* content-box: total width = 200 + 20*2 + 2*2 = 244px */
.box { width: 200px; padding: 20px; border: 2px solid; }

/* Common reset */
*, *::before, *::after { box-sizing: border-box; }
```
---
### 🔹 Margin vs Padding
> Padding is space inside the element (it gets the background color). Margin is space outside the element (transparent, pushes other elements away). Margin can be negative and auto; padding cannot be negative.
```css
.card { padding: 16px; margin: 0 auto; } /* margin auto centers a block horizontally */
```
---
### 🔹 Margin Collapsing ⭐
> When two vertical margins of block elements touch, they collapse into one margin equal to the larger one. It does not happen with horizontal margins, or inside flex/grid containers.
```css
h2 { margin-bottom: 20px; }
p  { margin-top: 30px; } /* gap between them = 30px, not 50px */
```
---
### 🔹 Absolute Units
> px is a fixed unit. It does not scale with the user's font settings.
---
### 🔹 Relative Units ⭐
- % → relative to the parent's size
- em → relative to the font-size of the element itself (or parent for font-size); compounds when nested
- rem → relative to the root (html) font-size; default 16px, so 1rem = 16px
- vw / vh → 1% of the viewport width / height
- dvh → dynamic viewport height (fixes mobile address-bar issues)
- ch → width of the "0" character (good for text line length)
```css
html { font-size: 16px; }
.title { font-size: 2rem; }       /* 32px */
.btn { padding: 0.5em 1em; }      /* scales with the button's font size */
.hero { min-height: 100dvh; }
.content { max-width: 65ch; }
```
---
### 🔹 em vs rem
> rem is predictable because it always uses the root font size. em compounds: a 1.2em element inside another 1.2em element becomes 1.44 times bigger. Use rem for font sizes and spacing, em for things that should scale with their own text (like button padding).
---
### 🔹 width, min-width, max-width
```css
.container { width: 100%; max-width: 1200px; margin: 0 auto; }
```
---
### 🎯 Interview Questions
- Explain the CSS box model. → Every element is a box of content, padding, border and margin, from inside out.
- Difference between content-box and border-box? → content-box width covers only the content (padding and border are added); border-box width includes padding and border.
- Difference between margin and padding? → Padding is inside the border and shows the background; margin is outside, transparent, can be negative or auto.
- What is margin collapsing? → Touching vertical margins of block elements merge into one, equal to the larger margin.
- Difference between em and rem? → em is relative to the element's (or parent's) font size and compounds; rem is always relative to the root font size.
- What are vh and vw? Why use dvh on mobile? → 1% of the viewport height/width. dvh follows the real visible height when mobile browser bars show and hide.
### ✍️ Practice Task
- Inspect any element in DevTools → Computed tab and read its box model.
- Convert a px-based layout to rem units.
