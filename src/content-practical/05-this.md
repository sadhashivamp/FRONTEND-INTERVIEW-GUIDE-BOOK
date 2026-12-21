---
id: this-lost-in-callback
title: this in a real feature: the button that forgot its object
tech: javascript
topic: this-keyword
minutes: 5
summary: Why this becomes undefined when you pass a method as a callback, and the three ways to fix it.
---
## Where you see it
You write a `player.play()` method that works perfectly, then pass it to a button or a timer and suddenly `this.song` is undefined. `this` is not decided where a function is written, but **how it is called**.
- Passing object methods to `setTimeout`, `addEventListener` or array methods
- Class components in older React code (`this.handleClick = this.handleClick.bind(this)`)
- Callbacks inside methods

## Understand the flow
```flow
Define player.play() | uses this.song :: Inside the method, `this` will be whatever object the function is called on.
Call player.play() | called with a dot :: The object before the dot is `this`, so this.song works.
!warn Pass it as a callback | setTimeout(player.play, 1000) :: You only pass the function. The link to `player` is lost.
Timer calls play() | a plain call, no dot :: In strict mode `this` is undefined (in sloppy mode it's the global object).
?How do we keep this? :: Pick the fix that fits the situation.
FIX 1: bind | player.play.bind(player) || FIX 2: arrow wrapper | () => player.play() :: A third fix: use arrow functions as class fields, which capture `this` lexically.
```

## Build it step by step
### Step 1: The bug
```js
"use strict";
const player = {
  song: "Na Repati Prema",
  play() {
    return "Playing " + this.song;
  },
};
const fn = player.play;
// fn() → TypeError: Cannot read properties of undefined (reading 'song')
```
### Step 2: Fix with bind
```js
const bound = player.play.bind(player); // this is fixed forever
```
### Step 3: Fix with an arrow wrapper
```js
setTimeout(() => console.log(player.play()), 0); // called with a dot again
```
### Step 4: Arrow functions take this from where they are written
```js
class Player {
  song = "Theme";
  play = () => "Playing " + this.song; // always this instance
}
```

## Try it
```js
const player = {
  song: "Na Repati Prema",
  play() {
    return "Playing " + (this ? this.song : "nothing (this is undefined)");
  },
};

console.log("1.", player.play()); // called with a dot

const lost = player.play;
console.log("2.", lost()); // plain call: this is lost

const fixed = player.play.bind(player);
console.log("3.", fixed());

setTimeout(() => console.log("4.", player.play()), 0);
```

## Common mistakes
- Using an arrow function as an **object method**: it doesn't get the object as `this`.
- Thinking `bind` can be overridden later: a bound function ignores later bind/call `this`.
- Forgetting that DOM event handlers written as normal functions get the element as `this`.

## Explain it in an interview
> `this` depends on how a function is called: with a dot it's the object, with new it's the new instance, with call/apply/bind it's what you pass, and in a plain call it's undefined in strict mode. Passing a method as a callback loses the object, so I fix it with bind, an arrow wrapper, or arrow-function class fields, since arrows take `this` from their surrounding scope.
