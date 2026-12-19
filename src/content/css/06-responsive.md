## Responsive Design & Media Queries
Responsive design means one website that looks and works well on every screen size: mobile, tablet, laptop and large monitors.
---
### 🔹 Responsive Design ⭐
> Responsive web design is an approach where the layout, images and text adapt to the screen size and device, using flexible layouts (flex/grid, %), flexible images and media queries.
---
### 🔹 Viewport Meta Tag
> Without this tag, mobile browsers show the desktop width zoomed out. It is required for responsive sites.
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```
---
### 🔹 Media Queries ⭐
> A media query applies CSS only when a condition is true, like the screen width, orientation or user preferences.
```css
/* Mobile first: base styles for small screens */
.products { display: grid; grid-template-columns: 1fr; gap: 16px; }

@media (min-width: 640px)  { .products { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .products { grid-template-columns: repeat(4, 1fr); } }

@media (orientation: landscape) {}
@media (prefers-color-scheme: dark) {}
@media (hover: hover) { .card:hover { transform: translateY(-4px); } }
```
---
### 🔹 Mobile-First vs Desktop-First ⭐
> Mobile-first writes default CSS for small screens and adds min-width media queries for bigger screens. Desktop-first writes for large screens and uses max-width to shrink. Mobile-first is recommended: simpler CSS, better performance on phones, and it is how Tailwind works (sm:, md:, lg:).
---
### 🔹 Common Breakpoints
| Name | Width |
| sm (large phones) | 640px |
| md (tablets) | 768px |
| lg (laptops) | 1024px |
| xl (desktops) | 1280px |
---
### 🔹 Responsive Units & Functions
> Use relative units (rem, %, vw) and CSS functions so sizes adapt smoothly.
```css
.container { width: min(100% - 2rem, 1200px); margin-inline: auto; }
h1 { font-size: clamp(1.5rem, 4vw, 3rem); } /* min, preferred, max */
.sidebar { width: max(250px, 20%); }
```
---
### 🔹 Responsive Images
```css
img { max-width: 100%; height: auto; display: block; }
.thumb { aspect-ratio: 1 / 1; object-fit: cover; }
```
---
### 🔹 Responsive Grid Without Media Queries
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
```
---
### 🔹 Container Queries (Modern) 🆕
> Container queries change a component's style based on the size of its parent container, not the whole screen. This makes components truly reusable.
```css
.card-wrapper { container-type: inline-size; }
@container (min-width: 400px) {
  .card { display: flex; }
}
```
---
### 🔹 Testing
- Chrome DevTools → Toggle device toolbar (Ctrl/Cmd + Shift + M)
- Test on a real phone
---
### 🎯 Interview Questions
- What is responsive design? → Building one site whose layout, images and text adapt to every screen size using flexible layouts, flexible images and media queries.
- Mobile-first vs desktop-first? Which is better and why? → Mobile-first writes base styles for small screens and adds min-width queries; it's preferred because the CSS is simpler and phones load less.
- What does the viewport meta tag do? → Tells mobile browsers to use the device width instead of a zoomed-out desktop width.
- What is clamp() used for? → Fluid values with limits: clamp(min, preferred, max), often for font sizes.
- How do you make a responsive grid without media queries? → grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)).
- What are container queries? → Styles that respond to the size of a parent container instead of the viewport.
### ✍️ Practice Task
- Build a product grid: 1 column on mobile, 2 on tablet, 4 on desktop.
- Make a heading that scales smoothly with clamp().
