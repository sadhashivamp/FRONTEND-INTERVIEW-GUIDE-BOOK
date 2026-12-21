---
id: closures-like-counter
title: Closures in a real feature: a private like counter
tech: javascript
topic: closures
minutes: 5
summary: How a closure keeps a value private and alive, shown with a like button counter that nobody can tamper with from outside.
---
## Where you see it
Every like button, cart counter or "load more" page number needs to remember a value between clicks. You could put it in a global variable, but then any other script can change it by mistake. A closure keeps that value **private** and **alive** inside a function.
- Like and view counters on social apps
- The `page` number in "Load more" buttons
- Event handlers that remember settings, such as `debounce` and `once`
- Module state in libraries before ES modules existed

## Understand the flow
```flow
Call createCounter() | It creates a local variable count = 0 :: A new execution context is created and `count` lives in its memory.
Return the inner functions | like() and getLikes() :: The inner functions are returned. They keep a hidden link to the scope where they were created.
!info createCounter() finishes | Normally its variables would be deleted :: The outer function's execution context is popped off the call stack.
!warn count is NOT deleted | Because like() still references it :: The garbage collector sees that a live function still points to `count`, so it stays in memory. That kept scope is the closure.
User clicks Like | like() runs :: like() reads and updates `count` through its closure: 0 → 1.
?Can outside code change count? :: Try `counter.count = 100`: it only adds a new property on the object, the real `count` is untouched.
NO: Only like() can change it | count stays private || YES: Only if you expose it | for example return count directly :: This is data encapsulation without classes.
```

## Build it step by step
### Step 1: Put the value inside a function
```js
function createCounter() {
  let count = 0; // private: only code inside this function can see it
}
```
### Step 2: Return functions that use the value
```js
function createCounter() {
  let count = 0;
  return {
    like() {
      count++;
      return count;
    },
    getLikes() {
      return count;
    },
  };
}
```
### Step 3: Every call gets its own private copy
```js
const postA = createCounter();
const postB = createCounter();
postA.like();
postA.like();
console.log(postA.getLikes()); // 2
console.log(postB.getLikes()); // 0, separate closure
```

## Try it
```js
function createCounter() {
  let count = 0;
  return {
    like() {
      count++;
      return count;
    },
    getLikes() {
      return count;
    },
  };
}

const post = createCounter();
post.like();
post.like();
console.log("likes:", post.getLikes());

post.count = 1000; // trying to cheat from outside
console.log("still:", post.getLikes()); // the private count is safe
```

## Common mistakes
- Using `var` in a loop with callbacks: all callbacks share one variable. Use `let`, which creates a new binding for each loop step.
- Thinking a closure copies the value. It keeps a **reference** to the variable, so later changes are visible.
- Creating closures that hold big objects (like a DOM node or large array) forever, which causes memory leaks. Remove listeners and timers when done.

## Explain it in an interview
> A closure is a function that remembers the variables from the scope where it was created, even after that outer function has returned. I use it for private state, like a like counter: `count` lives inside createCounter, and only the returned like() and getLikes() can read or change it. The same idea powers debounce, once, memoize and React hooks.
