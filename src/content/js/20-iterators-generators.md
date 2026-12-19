## Iterators & Generators 🆕
Iterators give a standard way to go through values one by one. Generators are special functions that make creating iterators easy, because they can pause and resume.
---
### 🔹 Iterable
> An iterable is any object that can be looped with for...of. It must have a Symbol.iterator method. Arrays, strings, Maps, Sets and arguments are built-in iterables. Plain objects are not iterable.
```js
for (const ch of "hi") console.log(ch); // h, i
```
---
### 🔹 Iterator
> An iterator is an object with a next() method. Each call to next() returns an object { value, done }. When there are no more values, done becomes true.
```js
const arr = [10, 20];
const it = arr[Symbol.iterator]();
it.next(); // { value: 10, done: false }
it.next(); // { value: 20, done: false }
it.next(); // { value: undefined, done: true }
```
---
### 🔹 Symbol.iterator
> Symbol.iterator is a built-in symbol. When an object has a method with this key that returns an iterator, the object becomes iterable.
```js
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next() {
        return current <= last
          ? { value: current++, done: false }
          : { value: undefined, done: true };
      },
    };
  },
};
for (const n of range) console.log(n); // 1 2 3
```
---
### 🔹 Generator Function
> A generator function is declared with function* and can pause its execution using yield. Calling it does not run the code immediately; it returns a generator object (an iterator). Each next() runs the code until the next yield.
```js
function* counter() {
  yield 1;
  yield 2;
  return 3;
}
const gen = counter();
gen.next(); // { value: 1, done: false }
gen.next(); // { value: 2, done: false }
gen.next(); // { value: 3, done: true }
```
---
### 🔹 yield
> yield pauses the generator and sends a value out. When next() is called again, the function continues from where it paused.
---
### 🔹 Generators Make Iterables Easy
> We can use a generator as Symbol.iterator, which is much shorter than writing next() manually.
```js
const range = {
  *[Symbol.iterator]() {
    for (let i = 1; i <= 3; i++) yield i;
  },
};
console.log([...range]); // [1, 2, 3]
```
---
### 🔹 Infinite Generator (Lazy Values)
> Generators create values only when asked, so they can represent infinite sequences without using lots of memory.
```js
function* idGenerator() {
  let id = 1;
  while (true) yield id++;
}
const ids = idGenerator();
ids.next().value; // 1
ids.next().value; // 2
```
---
### 🎯 Interview Questions
- What is the difference between an iterable and an iterator?
- How do you make a plain object iterable?
- What is a generator function? How is it different from a normal function?
- What does yield do?
- Where are generators used in real projects? (e.g., Redux-Saga, lazy sequences)
### ✍️ Practice Task
- Write a generator that returns Fibonacci numbers.
- Make an object range { from: 1, to: 5 } iterable.
