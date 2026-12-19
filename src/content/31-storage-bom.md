## Browser Storage, JSON & BOM
Browsers give JavaScript ways to save data (localStorage, sessionStorage, cookies) and to work with the browser itself through the BOM: window, location, history and navigator.
---
### 🔹 localStorage ⭐
> localStorage stores key-value strings in the browser with no expiry. Data stays after closing the tab or browser, and it is shared by all tabs of the same origin. It holds about 5–10 MB.
```js
localStorage.setItem("theme", "dark");
localStorage.getItem("theme"); // "dark"
localStorage.removeItem("theme");
localStorage.clear(); // remove everything
```
---
### 🔹 sessionStorage
> sessionStorage has the same API as localStorage, but the data lives only for that tab and is removed when the tab closes.
```js
sessionStorage.setItem("step", "2");
sessionStorage.getItem("step"); // "2"
```
---
### 🔹 Storing Objects with JSON ⭐
> Storage only saves strings. Use JSON.stringify() to save objects and arrays, and JSON.parse() to read them back.
```js
const cart = [{ id: 1, qty: 2 }];
localStorage.setItem("cart", JSON.stringify(cart));

const saved = JSON.parse(localStorage.getItem("cart") ?? "[]");
saved[0].qty; // 2
```
---
### 🔹 JSON
> JSON (JavaScript Object Notation) is a text format for sending data. Keys must be in double quotes. JSON.stringify skips functions and undefined values, and turns Dates into strings.
```js
JSON.stringify({ a: 1, fn() {}, u: undefined }); // '{"a":1}'
JSON.stringify({ name: "A" }, null, 2); // pretty-printed
JSON.parse('{"name":"A"}').name; // "A"
```
---
### 🔹 Cookies
> Cookies are small pieces of data (about 4 KB) that are sent to the server with every request. They can have an expiry date, and the server can mark them HttpOnly so JavaScript cannot read them (safer for auth tokens).
```js
document.cookie = "username=Chinna; max-age=86400; path=/";
document.cookie; // "username=Chinna; other=value"
```
---
### ⚖️ localStorage vs sessionStorage vs Cookies ⭐
| Feature | localStorage | sessionStorage | Cookies |
| Size | ~5–10 MB | ~5 MB | ~4 KB |
| Expiry | Never (until cleared) | When tab closes | Set by max-age/expires |
| Sent to server | No | No | Yes, with every request |
| Shared across tabs | Yes | No | Yes |
| Readable by JS | Yes | Yes | Yes, unless HttpOnly |
---
### 🔹 storage Event
> The storage event fires in other tabs of the same site when localStorage changes. It is used to sync data like logout across tabs.
```js
window.addEventListener("storage", (e) => {
  if (e.key === "token" && e.newValue === null) logout();
});
```
---
### 🔹 BOM (Browser Object Model)
> The BOM is the set of objects the browser gives JavaScript to work with the browser window itself, not the page content. The main one is window, the global object in browsers.
```js
window.innerWidth; // viewport width
window.scrollY; // how far the page is scrolled
window.open("https://example.com");
window.alert("Hi"); // also: confirm(), prompt()
```
---
### 🔹 location
> location holds the current URL and can change it.
```js
location.href; // full URL
location.pathname; // "/products/42"
location.search; // "?sort=price"
location.hash; // "#reviews"
location.reload();
location.assign("/login"); // navigate (keeps history)
location.replace("/login"); // navigate (replaces history entry)

new URLSearchParams(location.search).get("sort"); // "price"
```
---
### 🔹 history
> history lets us move back and forward, and pushState/replaceState change the URL without reloading the page. This is how single-page app routers like React Router work.
```js
history.back();
history.forward();
history.pushState({ page: 2 }, "", "/page/2"); // URL changes, no reload

window.addEventListener("popstate", (e) => {
  console.log("User pressed back/forward", e.state);
});
```
---
### 🔹 navigator
> navigator gives information about the browser and device.
```js
navigator.userAgent; // browser details
navigator.language; // "en-IN"
navigator.onLine; // true / false
navigator.clipboard.writeText("Copied!");
navigator.geolocation.getCurrentPosition((pos) => console.log(pos.coords));
```
---
### ⚖️ DOM vs BOM
| DOM | BOM |
| The page content (HTML tree) | The browser around the page |
| document, elements | window, location, history, navigator |
| Standardized by W3C/WHATWG | Browser-provided APIs |
---
### 🎯 Interview Questions
- Difference between localStorage, sessionStorage and cookies? → Size, expiry, whether sent to the server, and tab sharing (see the table).
- How do you store an object in localStorage? → JSON.stringify to save, JSON.parse to read.
- Where should you store auth tokens? → Ideally in HttpOnly, Secure cookies so JavaScript (and XSS) cannot read them.
- What is the BOM? → Browser objects like window, location, history and navigator.
- How does a SPA change the URL without reloading? → history.pushState, and it listens for popstate.
- Difference between location.assign and location.replace? → assign adds a history entry; replace does not, so Back skips it.
### ✍️ Practice Task
- Save a dark/light theme choice in localStorage and apply it on page load.
- Persist a shopping cart array in localStorage and restore it after refresh.
- Read the ?page= query parameter with URLSearchParams.
