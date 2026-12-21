---
id: event-delegation-todo
title: Event delegation in a real feature: one listener for a whole list
tech: javascript
topic: events-bubbling-delegation
minutes: 5
summary: Handle clicks on hundreds of list items, including ones added later, with a single listener on the parent.
---
## Where you see it
A todo list, a chat, or a table with 500 rows: each row has Delete and Edit buttons, and rows keep being added. Adding a listener to every button is slow and breaks for new rows. Event delegation uses **bubbling** to handle them all from one place.
- Lists and tables with action buttons
- Menus and tabs
- Infinite feeds where items are added all the time

## Understand the flow
```flow
User clicks ✕ on item 3 | the event starts at the button :: The button is the event target.
Event bubbles up | button → li → ul → body :: After the target, the event travels up through every parent.
!info The ul listener receives it | one listener on the parent :: We added only one listener, on the list itself.
Check event.target | closest('[data-action]') :: closest() finds the element that was actually clicked, even if you clicked an icon inside the button.
?Is it a delete button? :: Read data-action to decide what to do.
YES: Remove that li | works for new items too || NO: Toggle done | or ignore the click :: New items work automatically because the listener is on the parent.
```

## Build it step by step
### Step 1: Mark buttons with data attributes
```html
<ul id="list">
  <li>Learn closures <button data-action="delete">✕</button></li>
</ul>
```
### Step 2: One listener on the parent
```js
list.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn || !list.contains(btn)) return;
  if (btn.dataset.action === "delete") btn.closest("li").remove();
});
```

## Try it
```html
<input id="text" placeholder="New task" />
<button id="add">Add</button>
<ul id="list">
  <li>Learn closures <button data-action="delete">✕</button></li>
  <li>Practise debounce <button data-action="delete">✕</button></li>
</ul>
<script>
  const list = document.getElementById("list");
  const input = document.getElementById("text");

  // ONE listener handles every item, even ones added later
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    const li = e.target.closest("li");
    if (!li) return;
    if (btn && btn.dataset.action === "delete") {
      console.log("deleted:", li.firstChild.textContent.trim());
      li.remove();
    } else {
      li.style.textDecoration = li.style.textDecoration ? "" : "line-through";
    }
  });

  document.getElementById("add").addEventListener("click", () => {
    if (!input.value.trim()) return;
    const li = document.createElement("li");
    li.append(input.value.trim() + " ");
    const del = document.createElement("button");
    del.dataset.action = "delete";
    del.textContent = "✕";
    li.append(del);
    list.append(li);
    input.value = "";
  });
</script>
```

## Common mistakes
- Using `e.target` directly: if the button contains an icon, the target is the icon. Use `closest()`.
- Calling `stopPropagation()` somewhere inside, which stops the event before it reaches the parent.
- Some events don't bubble (`focus`, `blur`): use `focusin`/`focusout` for delegation.

## Explain it in an interview
> Events bubble from the clicked element up through its parents. Event delegation puts one listener on a parent and uses event.target.closest() to find which child was clicked. It uses less memory than hundreds of listeners and works for items added later, which is why it's common in lists, tables and feeds.
