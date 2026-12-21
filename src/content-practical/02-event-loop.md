---
id: event-loop-frozen-ui
title: Event loop in a real feature: why the page freezes
tech: javascript
topic: synchronous-asynchronous-event-loop
minutes: 6
summary: Why a heavy loop freezes buttons and scrolling, why a promise runs before setTimeout(0), and how to keep the UI responsive.
---
## Where you see it
You click "Export report" and the whole page stops: buttons don't respond, the spinner stops spinning. That's the event loop at work. JavaScript has **one main thread**, so while it runs your long code, it can't handle clicks or paint the screen.
- A huge loop or JSON parse blocks the page
- `setTimeout(fn, 0)` still runs after promise callbacks
- Loading spinners that never appear because the browser had no chance to paint

## Understand the flow
```flow
User clicks Export | The click handler is put on the call stack :: Your function starts running on the main thread.
!warn Heavy loop runs for 3 seconds | Call stack is busy :: While this runs, nothing else can happen: no clicks, no painting, no timers.
Clicks and timers wait | They sit in the task queue :: The browser keeps them in queues until the stack is empty.
Loop finishes | Stack is empty :: Now the event loop can pick the next job.
!info Run ALL microtasks first | Promise .then and await :: Microtasks have priority. The whole microtask queue is emptied before anything else.
Browser paints the screen | Spinner finally updates :: Rendering happens between tasks, which is why the UI looked frozen.
Run ONE task | e.g. the waiting click or setTimeout :: Then the loop repeats: microtasks, paint, next task.
?Is there still long work to do? :: Long work should be split so the browser gets a chance to breathe.
YES: Split it into chunks | setTimeout / requestIdleCallback, or a Web Worker || NO: Page stays responsive | Users can keep clicking :: A Web Worker runs heavy code on another thread completely.
```

## Build it step by step
### Step 1: See the order of execution
```js
console.log("1: sync");
setTimeout(() => console.log("4: task (setTimeout)"), 0);
Promise.resolve().then(() => console.log("3: microtask (promise)"));
console.log("2: sync");
```
### Step 2: The blocking version
```js
function exportReport(rows) {
  const out = [];
  for (const row of rows) out.push(expensiveFormat(row)); // blocks for seconds
  return out;
}
```
### Step 3: Split the work into chunks so the browser can paint in between
```js
async function exportInChunks(rows, chunkSize = 1000) {
  const out = [];
  for (let i = 0; i < rows.length; i += chunkSize) {
    for (const row of rows.slice(i, i + chunkSize)) out.push(expensiveFormat(row));
    await new Promise((r) => setTimeout(r, 0)); // give the event loop a turn
  }
  return out;
}
```

## Try it
```js
console.log("1: sync start");
setTimeout(() => console.log("5: setTimeout (task queue)"), 0);
Promise.resolve()
  .then(() => console.log("3: promise (microtask)"))
  .then(() => console.log("4: second microtask"));
queueMicrotask(() => console.log("3b: queueMicrotask"));
console.log("2: sync end");

// a blocking loop: everything above waits until it finishes
const start = Date.now();
while (Date.now() - start < 300) {}
console.log("2b: loop done after 300 ms (still before any async callback)");
```

## Common mistakes
- Thinking `setTimeout(fn, 0)` runs immediately. It waits for the stack to empty **and** for all microtasks.
- Putting heavy work in a click handler and showing a spinner first: the spinner never paints until the work ends.
- Creating an endless chain of microtasks: the browser can never paint, the page freezes just like a loop.

## Explain it in an interview
> JavaScript runs on one thread with a call stack. Async work like timers and fetch is handled by the browser, and the callbacks wait in queues. When the stack is empty, the event loop runs all microtasks (promises) first, then the browser can paint, then it takes one task like a setTimeout or a click. That's why a long loop freezes the UI, and why I split heavy work into chunks or move it to a Web Worker.
