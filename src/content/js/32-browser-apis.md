## Browser APIs
Beyond the DOM, browsers give JavaScript powerful built-in APIs for smooth animations, lazy loading, background work and offline support. Interviewers ask about them when discussing performance.
---
### 🔹 requestAnimationFrame() ⭐
> requestAnimationFrame(callback) runs the callback right before the browser's next repaint (about 60 times per second). It gives smoother animations than setInterval and pauses automatically in background tabs.
```js
const box = document.querySelector(".box");
let x = 0;

function move() {
  x += 2;
  box.style.transform = `translateX(${x}px)`;
  if (x < 300) requestAnimationFrame(move); // schedule the next frame
}
requestAnimationFrame(move);
```
---
### 🔹 IntersectionObserver ⭐
> IntersectionObserver tells us when an element enters or leaves the viewport, without listening to scroll events. Used for lazy-loading images, infinite scroll and "animate when visible".
```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src; // load the real image
      observer.unobserve(img);
    }
  });
}, { rootMargin: "200px" }); // start loading a bit early

document.querySelectorAll("img[data-src]").forEach((img) => observer.observe(img));
```
- Native shortcut for images: <img src="photo.jpg" loading="lazy">
---
### 🔹 ResizeObserver & MutationObserver
> ResizeObserver runs a callback when an element's size changes (better than window resize for components). MutationObserver runs a callback when the DOM changes: children added/removed or attributes changed.
```js
new ResizeObserver(([entry]) => {
  console.log("Width:", entry.contentRect.width);
}).observe(document.querySelector(".chart"));

new MutationObserver((mutations) => {
  console.log(mutations.length, "DOM changes");
}).observe(document.body, { childList: true, subtree: true });
```
---
### 🔹 Web Workers ⭐
> A Web Worker runs JavaScript in a separate background thread, so heavy work (big calculations, parsing large files) does not freeze the UI. Workers cannot access the DOM; they talk to the page with postMessage.
```js
// worker.js
self.onmessage = (e) => {
  const total = e.data.reduce((sum, n) => sum + n, 0); // heavy work
  self.postMessage(total);
};

// main.js
const worker = new Worker("worker.js");
worker.postMessage(bigArray);
worker.onmessage = (e) => console.log("Result:", e.data);
```
---
### 🔹 Service Workers
> A Service Worker is a script that sits between the web app and the network. It can cache files and API responses, which enables offline support, faster repeat loads and push notifications. It is the core of a PWA (Progressive Web App) and needs HTTPS.
```js
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}

// sw.js — serve from cache first, then network
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request)),
  );
});
```
---
### ⚖️ Web Worker vs Service Worker
| Web Worker | Service Worker |
| Runs heavy code off the main thread | Acts as a network proxy |
| Lives while the page is open | Lives independently of pages |
| Used for calculations, parsing | Used for caching, offline, push |
| No DOM access | No DOM access |
---
### 🔹 Clipboard, Geolocation & Notifications
```js
await navigator.clipboard.writeText("Copied text");

navigator.geolocation.getCurrentPosition(
  (pos) => console.log(pos.coords.latitude, pos.coords.longitude),
  (err) => console.log("Permission denied", err),
);

if ((await Notification.requestPermission()) === "granted") {
  new Notification("Build finished ✅");
}
```
---
### 🔹 History & URL APIs
> The URL and URLSearchParams classes make it easy to read and build URLs without string hacks.
```js
const url = new URL("https://shop.com/products?sort=price&page=2");
url.searchParams.get("page"); // "2"
url.searchParams.set("page", "3");
url.toString(); // "https://shop.com/products?sort=price&page=3"
```
---
### 🎯 Interview Questions
- Why use requestAnimationFrame instead of setInterval for animation? → It syncs with the screen refresh, is smoother, and pauses in hidden tabs.
- How would you lazy-load images? → IntersectionObserver (or loading="lazy") and set src when visible.
- How would you build infinite scroll? → Observe a sentinel element at the bottom with IntersectionObserver and load more when it appears.
- What is a Web Worker and its limitation? → A background thread for heavy work; it cannot touch the DOM.
- What is a Service Worker used for? → Caching, offline support, and push notifications (PWAs).
- Difference between Web Worker and Service Worker? → Web Worker offloads computation; Service Worker proxies network requests.
### ✍️ Practice Task
- Animate a box across the screen with requestAnimationFrame.
- Lazy-load a list of 20 images using IntersectionObserver.
- Move a slow loop (sum of 1 to 100 million) into a Web Worker and keep the UI responsive.
