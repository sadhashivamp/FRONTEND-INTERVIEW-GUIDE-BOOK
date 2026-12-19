## DOM Manipulation
DOM manipulation means changing the page with JavaScript: updating text, adding and removing elements, changing classes, attributes and styles.
---
### 🔹 textContent vs innerText vs innerHTML ⭐
> textContent gets or sets all the text, including hidden text, and is fast. innerText returns only visible text (it respects CSS). innerHTML gets or sets HTML markup, so it can create elements, but setting it with user input is unsafe (XSS).
```js
const box = document.querySelector("#box");

box.textContent = "Hello"; // plain text, safe
box.innerHTML = "<strong>Hello</strong>"; // parses HTML

const userInput = "<img src=x onerror=alert(1)>";
box.innerHTML = userInput; // ❌ XSS risk
box.textContent = userInput; // ✅ shown as plain text
```
---
### ⚖️ textContent vs innerText vs innerHTML
| Property | Returns | Parses HTML? | Notes |
| textContent | All text | No | Fast, includes hidden text |
| innerText | Visible text only | No | Respects CSS, slower (triggers layout) |
| innerHTML | HTML string | Yes | XSS risk with user input |
---
### 🔹 Creating & Adding Elements ⭐
> createElement() makes a new element. append() adds it as the last child, prepend() as the first, and before()/after() as siblings.
```js
const li = document.createElement("li");
li.textContent = "New task";
li.className = "task";

const list = document.querySelector("#tasks");
list.append(li); // add at end
list.prepend(li); // move to start
list.firstElementChild.after(li); // after first item
```
---
### ⚖️ append() vs appendChild()
| append() | appendChild() |
| Accepts nodes and strings | Accepts only one node |
| Can add many at once | One at a time |
| Returns undefined | Returns the added node |
---
### 🔹 Removing & Replacing Elements
> remove() deletes an element from the DOM. replaceWith() swaps it with another node.
```js
document.querySelector(".old-banner").remove();

const newEl = document.createElement("p");
newEl.textContent = "Updated";
document.querySelector(".old").replaceWith(newEl);
```
---
### 🔹 insertAdjacentHTML()
> insertAdjacentHTML() adds HTML at a specific position without replacing the existing content: beforebegin, afterbegin, beforeend, afterend.
```js
list.insertAdjacentHTML("beforeend", "<li>Last item</li>");
```
---
### 🔹 classList ⭐
> classList manages an element's CSS classes safely, without touching other classes.
```js
const btn = document.querySelector("button");
btn.classList.add("active");
btn.classList.remove("disabled");
btn.classList.toggle("open"); // add if missing, remove if present
btn.classList.contains("active"); // true
btn.classList.replace("old", "new");
```
---
### 🔹 Attributes & data-* Attributes
> getAttribute/setAttribute/removeAttribute work with any HTML attribute. data-* attributes store custom data and are read through element.dataset.
```js
// <button id="buy" data-product-id="42" data-price="999">Buy</button>
const buy = document.querySelector("#buy");

buy.getAttribute("id"); // "buy"
buy.setAttribute("disabled", "");
buy.removeAttribute("disabled");

buy.dataset.productId; // "42" (kebab-case → camelCase)
buy.dataset.price; // "999" (always a string)
```
---
### 🔹 Changing Styles
> element.style sets inline styles (camelCase names). getComputedStyle() reads the final style applied by CSS. Prefer toggling classes over setting many inline styles.
```js
box.style.backgroundColor = "yellow";
box.style.display = "none";

getComputedStyle(box).width; // e.g. "320px"
```
---
### 🔹 DocumentFragment
> A DocumentFragment is a lightweight container that is not part of the page. Building many elements inside it and adding it once causes only one reflow, which is faster.
```js
const fragment = document.createDocumentFragment();
for (let i = 1; i <= 1000; i++) {
  const li = document.createElement("li");
  li.textContent = `Item ${i}`;
  fragment.append(li);
}
list.append(fragment); // one DOM update
```
---
### 🔹 Reflow vs Repaint ⭐
> Reflow (layout) happens when the browser recalculates sizes and positions, for example after changing width or adding elements. Repaint happens when only the look changes, like color. Reflow is more expensive, so batch DOM changes and avoid reading layout values (offsetHeight) in loops while writing.
- Reflow triggers: adding/removing elements, changing width/height/font-size, reading offsetHeight or getBoundingClientRect after a change
- Repaint only: color, background-color, visibility
- transform and opacity can often skip both and run on the GPU (best for animations)
---
### 🔹 Virtual DOM (React link)
> Direct DOM updates are slow when done often. React keeps a Virtual DOM (a JavaScript copy of the UI), compares old and new versions (diffing), and applies only the minimal real DOM changes (reconciliation).
---
### 🎯 Interview Questions
- Difference between textContent, innerText and innerHTML? → textContent: all text, fast; innerText: visible text only; innerHTML: parses HTML (XSS risk).
- Why is innerHTML with user input dangerous? → It can run injected scripts (XSS); use textContent instead.
- Difference between append and appendChild? → append accepts many nodes and strings; appendChild accepts one node and returns it.
- How do you read a data-user-id attribute? → element.dataset.userId
- What is a DocumentFragment and why use it? → An off-page container to batch many inserts into a single reflow.
- Difference between reflow and repaint? → Reflow recalculates layout (expensive); repaint only redraws visuals.
### ✍️ Practice Task
- Build a to-do list: add items with createElement, delete with remove(), toggle done with classList.
- Render 1,000 list items using a DocumentFragment.
- Store a product id in data-id and read it on click using dataset.
