## DOM Basics & Selecting Elements
The DOM (Document Object Model) is the browser's tree of objects built from the HTML. JavaScript uses the DOM to read and change the page: find elements, update text, react to clicks.
---
### 🔹 DOM ⭐
> The DOM is a tree-like object representation of the HTML page. Every tag becomes an element node, and JavaScript can read and modify these nodes to change what the user sees.
```text
document
 └── html
      ├── head
      │    └── title
      └── body
           ├── h1
           └── ul
                ├── li
                └── li
```
---
### 🔹 document Object
> document is the entry point to the DOM. It represents the whole page and gives methods to find, create and change elements.
```js
document.title; // page title
document.body; // <body> element
document.documentElement; // <html> element
```
---
### 🔹 Node vs Element
> A Node is any item in the DOM tree: elements, text and comments. An Element is a node that is an HTML tag. Text between tags is a text node, not an element.
```js
const p = document.querySelector("p"); // <p>Hello</p>
p.nodeType; // 1 → element node
p.firstChild.nodeType; // 3 → text node
p.childNodes; // includes text nodes
p.children; // only element children
```
---
### 🔹 getElementById()
> getElementById() returns the single element with the given id, or null if none exists. It is the fastest selector.
```js
const title = document.getElementById("main-title");
```
---
### 🔹 querySelector() ⭐
> querySelector() returns the first element that matches a CSS selector, or null.
```js
document.querySelector(".card"); // first element with class card
document.querySelector("#login-btn"); // by id
document.querySelector("ul > li:last-child");
document.querySelector("[data-id='42']"); // by attribute
```
---
### 🔹 querySelectorAll() ⭐
> querySelectorAll() returns all matching elements as a static NodeList. A NodeList supports forEach, but not map/filter, so convert it with Array.from or spread when needed.
```js
const items = document.querySelectorAll(".item");
items.forEach((el) => el.classList.add("ready"));

const texts = [...items].map((el) => el.textContent);
```
---
### 🔹 getElementsByClassName() & getElementsByTagName()
> These return a live HTMLCollection that updates automatically when matching elements are added or removed. HTMLCollection has no forEach.
```js
const cards = document.getElementsByClassName("card");
const buttons = document.getElementsByTagName("button");
Array.from(cards).forEach((c) => console.log(c));
```
---
### ⚖️ NodeList vs HTMLCollection
| NodeList | HTMLCollection |
| From querySelectorAll | From getElementsBy... |
| Static (snapshot) | Live (auto-updates) |
| Has forEach | No forEach |
| Can contain any node type | Only elements |
---
### 🔹 DOM Traversal
> Traversal means moving from one element to related elements: parent, children and siblings.
```js
const item = document.querySelector(".active");

item.parentElement; // parent
item.children; // child elements
item.firstElementChild; // first child element
item.lastElementChild; // last child element
item.nextElementSibling; // next sibling
item.previousElementSibling; // previous sibling
item.closest(".list"); // nearest ancestor matching selector ⭐
```
---
### 🔹 closest() & matches()
> closest() walks up from the element (including itself) and returns the first ancestor matching a selector. matches() checks if an element matches a selector. Both are very useful in event delegation.
```js
const btn = document.querySelector("button");
btn.closest(".card"); // the card that contains the button
btn.matches(".primary"); // true / false
```
---
### 🔹 DOMContentLoaded vs load
> DOMContentLoaded fires when the HTML is parsed and the DOM is ready (images may still be loading). load fires when the whole page, including images and stylesheets, has finished loading.
```js
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM ready → safe to select elements");
});

window.addEventListener("load", () => {
  console.log("Everything loaded, including images");
});
```
---
### 🔹 script defer & async
> A normal script blocks HTML parsing. defer downloads in parallel and runs after parsing, in order. async downloads in parallel and runs as soon as it is ready, in any order.
| Attribute | Blocks parsing? | Runs when | Order kept? |
| none | Yes | Immediately | Yes |
| defer | No | After HTML is parsed | Yes |
| async | No | As soon as downloaded | No |
---
### 🎯 Interview Questions
- What is the DOM? → A tree of objects that represents the HTML page, which JavaScript can read and change.
- Difference between querySelector and getElementById? → getElementById finds by id only; querySelector accepts any CSS selector and returns the first match.
- Difference between NodeList and HTMLCollection? → NodeList is static and has forEach; HTMLCollection is live and has no forEach.
- Difference between children and childNodes? → children has only elements; childNodes also includes text and comment nodes.
- Difference between DOMContentLoaded and load? → DOMContentLoaded fires when the DOM is ready; load waits for images and styles too.
- Difference between defer and async? → defer runs after parsing in order; async runs as soon as it downloads, in any order.
### ✍️ Practice Task
- Select all list items and log their text using querySelectorAll and map.
- From a clicked button, find its parent .card using closest().
- Add a script with defer and one with async and observe the order in the console.
