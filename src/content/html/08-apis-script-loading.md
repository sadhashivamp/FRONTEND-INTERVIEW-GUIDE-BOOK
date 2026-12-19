## HTML5 APIs & Script Loading
HTML5 added many built-in browser features (APIs) and better ways to load JavaScript, so pages are faster and more powerful.
---
### 🔹 script, async and defer ⭐
> A normal script tag stops HTML parsing until the script is downloaded and executed. async downloads the script in parallel and runs it as soon as it is ready (order is not guaranteed). defer downloads in parallel and runs after the HTML is fully parsed, in the order written.
```html
<script src="app.js"></script>               <!-- blocks parsing -->
<script async src="analytics.js"></script>   <!-- independent scripts -->
<script defer src="main.js"></script>        <!-- best for app code -->
<script type="module" src="app.js"></script> <!-- deferred by default -->
```
| | Blocks parsing | Runs when | Keeps order |
| normal | ✅ Yes | Immediately | ✅ |
| async | ❌ No | When downloaded | ❌ |
| defer | ❌ No | After HTML parsed | ✅ |
---
### 🔹 Resource Hints (Performance)
> Resource hints tell the browser to prepare important resources early.
```html
<link rel="preload" href="/fonts/inter.woff2" as="font" crossorigin />
<link rel="preconnect" href="https://api.example.com" />
<link rel="dns-prefetch" href="https://cdn.example.com" />
<link rel="prefetch" href="/next-page.js" />
```
- preload → needed now on this page, load with high priority
- prefetch → maybe needed on the next page, load in idle time
- preconnect → open the connection to another domain early
---
### 🔹 data-* Attributes
> data-* attributes store custom data on elements, read in JavaScript with dataset.
```html
<button data-product-id="42">Add</button>
<script>
  btn.dataset.productId; // "42"
</script>
```
---
### 🔹 Web Storage API
> localStorage and sessionStorage store key-value strings in the browser. localStorage has no expiry; sessionStorage lasts for the tab session. (See the JavaScript Browser Storage topic.)
---
### 🔹 Canvas vs SVG
> canvas draws pixels with JavaScript (good for games and charts with many points). SVG draws shapes as DOM elements with XML (good for icons, logos and scalable graphics, can be styled with CSS).
---
### 🔹 Geolocation API
```js
navigator.geolocation.getCurrentPosition(
  (pos) => console.log(pos.coords.latitude, pos.coords.longitude),
  (err) => console.error(err.message)
);
```
---
### 🔹 Intersection Observer ⭐
> Intersection Observer tells us when an element enters or leaves the viewport. It is used for lazy loading images, infinite scroll and animations on scroll, without heavy scroll listeners.
```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) loadMore();
  });
});
observer.observe(document.querySelector("#sentinel"));
```
---
### 🔹 Web Workers
> A Web Worker runs JavaScript in a background thread, so heavy calculations do not freeze the UI. Workers cannot access the DOM; they talk to the main thread with postMessage.
---
### 🔹 Native Lazy Loading
> loading="lazy" tells the browser to load images or iframes only when they are close to the viewport.
```html
<img src="product.jpg" alt="Shoes" loading="lazy" width="300" height="300" />
```
---
### 🔹 Other Useful HTML5 Features
- dialog element for native modals
- details / summary for accordions without JavaScript
- template element for HTML that is not rendered until used by JS
- contenteditable to make any element editable
---
### 🎯 Interview Questions
- Difference between script, async and defer? ⭐ → A normal script blocks parsing; async downloads in parallel and runs as soon as ready (no order); defer downloads in parallel and runs in order after parsing.
- Difference between preload and prefetch? → preload fetches a resource needed now on this page at high priority; prefetch fetches something likely needed for a future page at low priority.
- What are data attributes? → Custom data-* attributes for storing extra data on elements, read with element.dataset.
- Canvas vs SVG? → Canvas is a pixel bitmap drawn by JavaScript, fast for many objects; SVG is vector shapes in the DOM, scalable and stylable with CSS.
- What is Intersection Observer used for? → Detecting when elements enter the viewport: lazy loading, infinite scroll, scroll animations and impression tracking.
- What is a Web Worker? Can it access the DOM? → A background thread for heavy JavaScript. It cannot access the DOM and communicates with postMessage.
### ✍️ Practice Task
- Build infinite scroll using Intersection Observer.
- Make an FAQ section using details and summary.
