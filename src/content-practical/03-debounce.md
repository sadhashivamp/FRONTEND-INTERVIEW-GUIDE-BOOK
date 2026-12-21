---
id: debounce-search-box
title: Debounce in a real feature: a search box that doesn't spam the API
tech: javascript
topic: debounce-throttle-memoization-currying
minutes: 5
summary: Typing "react" in a search box fires 5 events. Debounce turns them into one API call after the user pauses.
---
## Where you see it
Every search box on Amazon, Flipkart or YouTube suggests results while you type, but it doesn't call the server on every key. Without debounce, typing "laptop" sends 6 requests; slow ones can even come back late and show wrong results.
- Search suggestions and autocomplete
- Auto-save in Google Docs-style editors
- Validating a username ("is it taken?") while typing
- Window resize handlers that recalculate layout

## Understand the flow
```flow
User types "r" | input event fires :: debounce clears the old timer (none yet) and starts a new 300 ms timer.
User types "e", "a", "c" quickly | each key fires an event :: Every event cancels the previous timer and starts a fresh one. Nothing is sent yet.
User types "t" and stops | last event at 0 ms :: A new 300 ms timer starts. This time no new key arrives.
!warn 300 ms pass with no typing | the timer finishes :: Only now does the real function run, with the latest value "react".
Call the search API once | /search?q=react :: One request instead of five.
?Did the user type again while waiting? :: If they type before the response arrives, the old response must be ignored.
YES: Ignore the old response | or cancel it with AbortController || NO: Show the results | render the list
```

## Build it step by step
### Step 1: Write debounce
```js
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer); // cancel the previous plan
    timer = setTimeout(() => fn.apply(this, args), delay); // plan a new call
  };
}
```
### Step 2: Wrap the search function
```js
const search = (query) => console.log("API call for:", query);
const debouncedSearch = debounce(search, 300);
input.addEventListener("input", (e) => debouncedSearch(e.target.value));
```
### Step 3: Ignore stale responses
```js
let latest = 0;
async function search(query) {
  const id = ++latest;
  const results = await fetchResults(query);
  if (id !== latest) return; // a newer search started, drop this one
  render(results);
}
```

## Try it
```js
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const search = debounce((q) => console.log("API call for:", q), 300);

// simulate fast typing: r, re, rea, reac, react (60 ms apart)
["r", "re", "rea", "reac", "react"].forEach((text, i) => {
  setTimeout(() => {
    console.log("typed:", text);
    search(text);
  }, i * 60);
});
```

## Common mistakes
- Creating a new debounced function on every render (in React), so the timer never survives. Create it once with useMemo/useRef, or debounce the value with a useDebounce hook.
- Forgetting `this` and the arguments: use `fn.apply(this, args)`.
- Using debounce for scroll position updates; throttle fits better when you need updates **during** the action.

## Explain it in an interview
> Debounce delays a function until the events stop for a given time. Each new event clears the previous timer and starts a new one, so typing "react" fires one API call after the user pauses instead of five. I use it for search boxes and auto-save, and pair it with ignoring stale responses so an old request can't overwrite newer results.
