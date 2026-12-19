## Top JavaScript Interview Questions
The questions interviewers ask most often in frontend JavaScript rounds, with short, interview-ready answers. Say the answer out loud first, then tap Show answer to check. If an answer feels shaky, go back to that topic's page and revise it.
---
### 🎯 Basics & Data Types
- What is the difference between var, let and const? → var is function-scoped, can be re-declared and is hoisted as undefined. let and const are block-scoped, cannot be re-declared and stay in the Temporal Dead Zone until declared. const cannot be re-assigned, but the contents of a const object or array can still change.
- What are the data types in JavaScript? → 7 primitives (string, number, boolean, undefined, null, symbol, bigint) and 1 non-primitive: object (which includes arrays and functions).
- What is the difference between null and undefined? → undefined means a variable is declared but has no value (set by JavaScript). null means "no value" and is assigned on purpose by the developer. typeof null is "object", a historic bug.
- What is the difference between == and ===? → == compares after converting both values to the same type (type coercion). === compares value and type with no conversion. Always prefer ===.
- What are truthy and falsy values? → Falsy values become false in a condition: false, 0, -0, 0n, "", null, undefined and NaN. Everything else is truthy, including "0", [] and {}.
- What is type coercion? → JavaScript automatically converting a value from one type to another, for example "5" + 2 gives "52" and "5" - 2 gives 3. Explicit conversion uses Number(), String() or Boolean().
- What is NaN and how do you check for it? → NaN means "Not a Number", the result of an invalid math operation. Its type is number and it is not equal to itself, so check with Number.isNaN(value).
- What is the difference between primitive and reference types? → Primitives are stored and copied by value, so copies are independent. Objects are stored by reference, so copying a variable copies the reference and both variables point to the same object.
- Why is 0.1 + 0.2 not equal to 0.3? → Numbers are stored as 64-bit binary floating point, which can't represent some decimals exactly, so the result is 0.30000000000000004. Compare with a tolerance (Math.abs(a - b) < Number.EPSILON) or round with toFixed.
- Is JavaScript statically or dynamically typed? → Dynamically typed: the type belongs to the value and is decided at runtime, so the same variable can hold a number and later a string.
---
### 🎯 Functions & Scope
- What is the difference between a function declaration and a function expression? → A declaration is fully hoisted, so it can be called before it appears. An expression is assigned to a variable and follows that variable's hoisting rules, so it can't be called before its line.
- What is the difference between arrow functions and normal functions? → Arrow functions are shorter, have no own this (they use the surrounding this), no arguments object, no prototype and can't be used with new. Normal functions get this from how they are called.
- What is scope and what types exist? → Scope decides where a variable can be accessed. JavaScript has global scope, function scope and block scope (for let and const).
- What is lexical scope? → A function can access variables from the place where it was written, not where it is called. Inner functions can read outer variables.
- What is the scope chain? → When a variable is used, JavaScript looks in the current scope, then each outer scope up to global. If it isn't found, it throws a ReferenceError.
- What is hoisting? → During the creation phase, memory is set up for declarations before code runs. var is hoisted as undefined, let/const are hoisted but uninitialized (TDZ), and function declarations are hoisted completely.
- What is the Temporal Dead Zone? → The time between entering a scope and the line where a let or const variable is declared. Accessing the variable in that time throws a ReferenceError.
- What is an execution context? → The environment where code runs, holding its variables, scope chain and this. There is one global execution context, and a new function execution context is created for every function call. Each has a creation phase and an execution phase.
- What is the call stack? → A LIFO stack that tracks which function is running. Calling a function pushes its context; returning pops it. Too many nested calls cause a stack overflow.
- What is a higher-order function? → A function that takes a function as an argument, returns a function, or both. map, filter, reduce and setTimeout are examples.
- What is a pure function? → A function that always returns the same output for the same input and has no side effects such as changing outside variables, the DOM or making API calls.
- What is an IIFE? → An Immediately Invoked Function Expression: a function that runs right after it is defined, (function () {})(). It was used to create a private scope before let/const and modules.
---
### 🎯 Closures & this
- What is a closure? ⭐ → A function that remembers the variables from its outer scope even after the outer function has finished running. Every function in JavaScript forms a closure over its lexical environment.
- Give real uses of closures. → Private variables (counters, bank account), function factories, memoization caches, debounce and throttle, event handlers, and React hooks like useState.
- What is the classic var-in-a-loop setTimeout problem? → for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)) prints 3 3 3 because var shares one i. Fix it with let (new i per iteration) or wrap it in an IIFE that captures the value.
- What is this in JavaScript? → this refers to the object that is calling the function, decided at call time. Method call → the object; plain call → undefined in strict mode (window otherwise); new → the new object; arrow function → this from the surrounding scope.
- What is the difference between call, apply and bind? → All three set this. call invokes immediately with arguments one by one, apply invokes immediately with arguments as an array, and bind returns a new function with this fixed, to call later.
- Why does this become undefined when a method is passed as a callback? → The function is called on its own, not as obj.method(), so it loses its object. Fix it with bind, an arrow function wrapper, or a class field arrow function.
- What is currying? → Turning a function with many arguments into a chain of single-argument functions: f(a, b, c) becomes f(a)(b)(c). It relies on closures and helps create reusable, pre-filled functions.
---
### 🎯 Objects, Prototypes & Classes
- What is prototypal inheritance? → Every object has a hidden link to another object, its prototype. If a property isn't found on the object, JavaScript looks it up through this prototype chain until it reaches null.
- What is the difference between prototype and __proto__? → prototype is a property of constructor functions and classes, used as the parent for new instances. __proto__ (or Object.getPrototypeOf) is the link on each object to its own prototype.
- Are JavaScript classes real classes? → They are syntactic sugar over constructor functions and prototypes. typeof a class is "function"; classes add cleaner syntax, strict mode, extends/super, static and private # fields.
- What does the new keyword do? → It creates an empty object, links it to the constructor's prototype, runs the constructor with this pointing to the new object, and returns that object (unless the constructor returns another object).
- What is the difference between shallow copy and deep copy? → A shallow copy (spread, Object.assign) copies only the top level, so nested objects are still shared. A deep copy (structuredClone) copies every level so nothing is shared.
- What is the difference between Object.freeze and Object.seal? → freeze blocks adding, deleting and changing properties. seal blocks adding and deleting but still allows changing existing properties. Both are shallow.
- What is the difference between Map and Object? → Map accepts keys of any type, keeps insertion order, has a size property and is directly iterable. Objects only use string/symbol keys and are better for fixed-shape records.
- What are WeakMap and WeakSet? → Collections that hold object keys weakly, so the objects can still be garbage collected. They are not iterable and have no size. Used for private data or caches tied to objects.
- How do you check if a value is an array? → Array.isArray(value), because typeof [] returns "object".
---
### 🎯 Arrays & ES6+
- What is the difference between map, filter, reduce and forEach? → map returns a new transformed array, filter returns a new array with matching items, reduce combines everything into one value, and forEach just runs a function for each item and returns undefined.
- What is the difference between slice and splice? → slice returns a copy of part of the array without changing it. splice changes the original array by removing, replacing or inserting items.
- What is the difference between find and filter? → find returns the first matching element (or undefined). filter returns an array of all matching elements.
- How do you remove duplicates from an array? → [...new Set(array)]. For objects, use a Map keyed by a unique field such as id.
- What is the difference between spread and rest? → Both use ... syntax. Spread expands an array or object into individual values; rest collects remaining values into an array or object in parameters and destructuring.
- What is destructuring? → Syntax for unpacking array items or object properties into variables, with support for defaults, renaming and nesting: const { name, age = 18 } = user.
- What is the difference between for...in and for...of? → for...in loops over the keys of an object. for...of loops over the values of an iterable like arrays, strings, Maps and Sets.
- What is optional chaining and nullish coalescing? → ?. safely reads nested properties and returns undefined instead of throwing if something is null/undefined. ?? gives a default only for null or undefined, unlike || which also replaces 0, "" and false.
- What are named and default exports? → A file can have many named exports (imported with the same name inside { }) and only one default export (imported with any name, without { }).
- What are generators? → Functions declared with function* that can pause with yield and resume when next() is called, returning { value, done }. Useful for lazy sequences and custom iterators.
---
### 🎯 Async JavaScript
- Is JavaScript single-threaded? How does it handle async work? ⭐ → Yes, it has one call stack. Async work (timers, network, events) is handled by browser Web APIs, and the event loop pushes their callbacks back onto the stack when it is empty.
- What is the event loop? ⭐ → A loop that keeps checking if the call stack is empty. When it is, it first runs all microtasks (promise callbacks, queueMicrotask), then takes one macrotask (setTimeout, events), and repeats.
- What is the difference between microtasks and macrotasks? → Microtasks (.then, .catch, queueMicrotask, code after await) have higher priority and all run before the next macrotask. Macrotasks include setTimeout, setInterval and DOM events.
- Why does a Promise callback run before setTimeout(fn, 0)? → Promise callbacks go to the microtask queue, which is fully emptied before the event loop picks the next macrotask from the callback queue.
- What is a Promise and what are its states? → An object representing a value that will be available later. It is pending, then becomes fulfilled (with a value) or rejected (with an error), and once settled it can't change.
- What is the difference between Promise.all, allSettled, race and any? → all resolves when every promise succeeds and rejects on the first failure; allSettled waits for all and reports each result; race settles with the first one to finish; any resolves with the first success and rejects only if all fail.
- What is async/await? → Syntax over promises. An async function always returns a promise; await pauses that function until a promise settles and gives its value, so async code reads top to bottom. Errors are handled with try/catch.
- What is callback hell and how do you avoid it? → Deeply nested callbacks that are hard to read and handle errors in. Avoid it with promises, async/await and small named functions.
- How do you run API calls in parallel with async/await? → Start them together and await Promise.all([callA(), callB()]) instead of awaiting each one in sequence.
- Does fetch reject on a 404 or 500? → No. fetch only rejects on network failure. Check response.ok (status 200–299) and throw an error yourself.
- What is the difference between debounce and throttle? ⭐ → Debounce runs the function once after the calls stop for a delay (search input, auto-save). Throttle runs it at most once per time interval while calls continue (scroll, resize).
---
### 🎯 DOM, Events & Browser
- What is the DOM? → The Document Object Model: a tree of objects built from the HTML, which JavaScript uses to read and change the page.
- What is event bubbling and capturing? ⭐ → When an event happens, it first travels down from window to the target (capturing), then back up from the target to window (bubbling). Listeners run in the bubbling phase by default; pass { capture: true } for capturing.
- What is event delegation? ⭐ → Adding one listener to a parent instead of many on each child, and using event.target (or closest) to see which child was clicked. It uses bubbling, saves memory and works for elements added later.
- What is the difference between preventDefault and stopPropagation? → preventDefault stops the browser's default action (form submit, link navigation). stopPropagation stops the event from moving to other elements.
- What is the difference between event.target and event.currentTarget? → target is the element where the event started. currentTarget is the element whose listener is currently running.
- What is the difference between textContent, innerText and innerHTML? → textContent returns all text and is fast; innerText returns only visible text; innerHTML reads or writes HTML markup and is unsafe with user input because of XSS.
- What is the difference between localStorage, sessionStorage and cookies? → localStorage keeps data with no expiry and is shared across tabs; sessionStorage lasts only for the tab; cookies are small, can expire and are sent to the server with every request (HttpOnly cookies can't be read by JS).
- What is the difference between defer and async on a script tag? → Both download without blocking parsing. defer runs scripts after the HTML is parsed, in order; async runs each script as soon as it downloads, in any order.
- What is the difference between DOMContentLoaded and load? → DOMContentLoaded fires when the HTML is parsed and the DOM is ready. load fires after everything, including images and stylesheets, has loaded.
- What is CORS? → A browser security rule that blocks reading responses from another origin unless the server allows it with headers like Access-Control-Allow-Origin. It must be fixed on the server or with a proxy.
- What is XSS and how do you prevent it? → Cross-Site Scripting: an attacker's script runs on your page through injected content. Prevent it by escaping output (textContent, React's default), avoiding innerHTML, sanitizing HTML and using a Content Security Policy.
- What is the difference between reflow and repaint? → Reflow recalculates layout (sizes and positions) after changes like width or adding elements, and is expensive. Repaint only redraws visuals like color.
- What causes memory leaks in frontend apps? → Timers and intervals that are never cleared, event listeners never removed, detached DOM nodes kept in variables, accidental globals, and caches that keep growing.
---
### 🎯 Error Handling & Misc
- How do you handle errors in JavaScript? → Use try/catch/finally for synchronous code and async/await, .catch() for promise chains, and throw Error objects (or custom Error classes) so you get a message and stack trace.
- Why doesn't try/catch catch an error thrown inside setTimeout? → The callback runs later, after the try block has already finished. Handle the error inside the callback or use promises with await in a try block.
- What is strict mode? → A safer mode enabled with "use strict" (automatic in modules and classes). It throws errors for silent mistakes like assigning to undeclared variables and makes this undefined in plain function calls.
- What is a polyfill? → Code that implements a feature for environments that don't support it, like adding Array.prototype.includes to an old browser. Interviewers often ask you to write polyfills for map, bind or Promise.all.
- What is the difference between a polyfill and a transpiler? → A polyfill adds missing APIs at runtime. A transpiler like Babel rewrites new syntax (like arrow functions) into older syntax at build time.
- What is memoization? → Caching a function's results by input so repeated calls with the same input return the cached value instead of recalculating. React's useMemo and React.memo use the same idea.
- What is tree shaking? → Removing unused exported code from the final bundle. It works with ES Modules because imports are static and can be analysed at build time.
---
### ✍️ Practice Task
- Answer every question out loud in under a minute before tapping Show answer.
- Mark the ones you missed and revise their topic pages the same day.
- Repeat this page once a week until you can answer all of them confidently.
