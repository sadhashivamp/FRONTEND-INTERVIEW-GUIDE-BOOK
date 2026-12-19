## Events, Bubbling & Delegation
Events are signals that something happened on the page: a click, a key press, a form submit. JavaScript listens for events and runs code in response. How events travel through the DOM is a favorite interview topic.
---
### 🔹 addEventListener() ⭐
> addEventListener(type, handler, options) attaches a function that runs when the event happens. Many listeners can be added to the same element, unlike onclick which keeps only one.
```js
const btn = document.querySelector("#save");

function handleClick(event) {
  console.log("Saved!", event.target);
}
btn.addEventListener("click", handleClick);
btn.removeEventListener("click", handleClick); // needs the same function reference
```
---
### 🔹 Event Object
> The handler receives an event object with details about what happened.
```js
input.addEventListener("keydown", (e) => {
  e.type; // "keydown"
  e.key; // "Enter"
  e.target; // the element where the event started
  e.currentTarget; // the element the listener is attached to
});
```
---
### ⚖️ event.target vs event.currentTarget ⭐
| event.target | event.currentTarget |
| Element that started the event | Element whose listener is running |
| Can be a deep child | Always the element with the listener |
| Changes with where you click | Same as this in a normal function handler |
---
### 🔹 Event Propagation ⭐
> When an event happens on an element, it travels in three phases: capturing (from window down to the target), target (at the element), and bubbling (from the target back up to window).
```text
Capturing ↓   window → document → body → div → button
Target    ●   button
Bubbling  ↑   button → div → body → document → window
```
---
### 🔹 Event Bubbling ⭐
> By default, listeners run in the bubbling phase: the event fires on the target first and then on each parent up the tree.
```js
// <div id="parent"><button id="child">Click</button></div>
parent.addEventListener("click", () => console.log("parent"));
child.addEventListener("click", () => console.log("child"));
// Click the button → "child", then "parent"
```
---
### 🔹 Event Capturing
> Passing { capture: true } (or true) makes the listener run in the capturing phase, on the way down, before the target's own listeners.
```js
parent.addEventListener("click", () => console.log("parent"), { capture: true });
child.addEventListener("click", () => console.log("child"));
// Click the button → "parent", then "child"
```
---
### 🔹 stopPropagation() & preventDefault() ⭐
> stopPropagation() stops the event from moving to other elements (no more bubbling or capturing). preventDefault() stops the browser's default action, like a form submitting or a link navigating. They do different things.
```js
form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload
  saveForm();
});

modal.addEventListener("click", (e) => {
  e.stopPropagation(); // clicks inside the modal won't reach the overlay
});
```
---
### ⚖️ preventDefault() vs stopPropagation()
| preventDefault() | stopPropagation() |
| Stops the browser's default action | Stops the event travelling to parents |
| Form submit, link click, checkbox tick | Bubbling / capturing |
| Event still bubbles | Default action still happens |
---
### 🔹 Event Delegation ⭐
> Event delegation means adding one listener to a parent instead of many listeners to each child. It uses bubbling and event.target to find which child was clicked. It saves memory and also works for children added later.
```js
// <ul id="todo-list"> with many <li> and delete buttons
const list = document.querySelector("#todo-list");

list.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".delete");
  if (!deleteBtn) return; // clicked something else
  deleteBtn.closest("li").remove();
});
// New <li> items added later work automatically ✅
```
---
### 🔹 Listener Options: once & passive
> once: true removes the listener after the first call. passive: true promises the handler won't call preventDefault, which makes scrolling smoother.
```js
btn.addEventListener("click", showWelcome, { once: true });
window.addEventListener("scroll", onScroll, { passive: true });
```
---
### 🔹 Common Event Types
- Mouse: click, dblclick, mouseenter, mouseleave, mouseover, mouseout
- Keyboard: keydown, keyup
- Form: submit, input, change, focus, blur
- Window: load, resize, scroll, DOMContentLoaded
- Note: mouseenter/mouseleave do not bubble; mouseover/mouseout do. focus/blur do not bubble; focusin/focusout do.
---
### 🔹 Custom Events
> We can create and send our own events with CustomEvent and dispatchEvent, passing data in detail.
```js
const event = new CustomEvent("cart:added", { detail: { id: 42 } });

document.addEventListener("cart:added", (e) => {
  console.log("Added product", e.detail.id);
});
document.dispatchEvent(event);
```
---
### 🎯 Interview Questions
- What is event bubbling? → The event runs on the target first, then on each ancestor up to window.
- What is event capturing and how do you enable it? → The event runs from window down to the target; pass { capture: true }.
- Difference between preventDefault and stopPropagation? → preventDefault stops the default browser action; stopPropagation stops the event moving to other elements.
- What is event delegation and why use it? → One listener on a parent handles events from children via bubbling; fewer listeners and works for dynamic elements.
- Difference between target and currentTarget? → target is where the event started; currentTarget is where the listener is attached.
- Why does removeEventListener sometimes not work? → It needs the exact same function reference (not a new arrow function) and the same capture option.
### ✍️ Practice Task
- Build nested divs, add listeners to each, and log the order for bubbling and capturing.
- Create a to-do list using a single delegated click listener on the <ul>.
- Stop a form from reloading the page and log its values instead.
