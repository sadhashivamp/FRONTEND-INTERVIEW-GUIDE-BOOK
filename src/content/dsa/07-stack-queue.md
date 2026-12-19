## Stack & Queue
Stack = Last In First Out (like a pile of plates). Queue = First In First Out (like a line at a ticket counter). In JS both are usually plain arrays.
---
### 🔹 Stack ⭐
> A stack is a LIFO (Last In, First Out) data structure. push adds to the top, pop removes from the top, peek looks at the top. All are O(1). Used for undo, the browser back button, matching brackets, and the JS call stack.
```js
const stack = [];
stack.push(1); stack.push(2);
stack.pop();              // 2
stack[stack.length - 1];  // peek → 1
```
---
### 🔹 Queue
> A queue is a FIFO (First In, First Out) data structure. enqueue adds at the back, dequeue removes from the front. Used for BFS, task scheduling, and the JS event loop task queue.
```js
const queue = [];
queue.push(1); queue.push(2);
queue.shift(); // 1  (O(n) in arrays; use a head index for large queues)
```
---
### ❓ 1. Valid Parentheses ⭐
```js
// Check if a string of ()[]{} is balanced and properly nested.
isValid("({[]})"); // → true
isValid("(]"); // → false
```
```js
function isValid(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of s) {
    if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}
```
> Push opening brackets. On a closing bracket the top of the stack must be its matching opener. At the end the stack must be empty. Time O(n), Space O(n).
---
### ❓ 2. Implement Queue Using Two Stacks
```js
// Build a queue (push, pop, peek, empty) using only stack operations.
const q = new MyQueue(); q.push(1); q.push(2);
q.pop(); // → 1
```
```js
class MyQueue {
  constructor() { this.inStack = []; this.outStack = []; }
  push(x) { this.inStack.push(x); }
  pop() { this.peek(); return this.outStack.pop(); }
  peek() {
    if (!this.outStack.length) {
      while (this.inStack.length) this.outStack.push(this.inStack.pop());
    }
    return this.outStack[this.outStack.length - 1];
  }
  empty() { return !this.inStack.length && !this.outStack.length; }
}
```
> Push into inStack. When outStack is empty, move everything over, which reverses the order so the oldest item is on top. Amortized O(1) per operation.
---
### ❓ 3. Min Stack ⭐
```js
// Design a stack with push, pop, top and getMin, all in O(1).
const s = new MinStack(); s.push(5); s.push(2); s.push(8);
s.getMin(); // → 2
```
```js
class MinStack {
  constructor() { this.stack = []; this.mins = []; }
  push(val) {
    this.stack.push(val);
    const min = this.mins.length ? Math.min(val, this.getMin()) : val;
    this.mins.push(min);
  }
  pop() { this.stack.pop(); this.mins.pop(); }
  top() { return this.stack[this.stack.length - 1]; }
  getMin() { return this.mins[this.mins.length - 1]; }
}
```
> A second stack stores the minimum at each level, so popping restores the previous minimum automatically.
---
### ❓ 4. Next Greater Element ⭐
```js
// For each element, find the next element to its right that is greater; -1 if none.
nextGreater([2, 1, 2, 4, 3]); // → [4, 2, 4, -1, -1]
```
```js
function nextGreater(nums) {
  const result = Array(nums.length).fill(-1);
  const stack = []; // indices waiting for an answer
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}
```
> Monotonic stack: when a bigger number arrives it answers every smaller number waiting on the stack. Each index is pushed and popped once. Time O(n).
---
### ❓ 5. Daily Temperatures
```js
// For each day, how many days until a warmer temperature? 0 if never.
dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]); // → [1, 1, 4, 2, 1, 1, 0, 0]
```
```js
function dailyTemperatures(temps) {
  const result = Array(temps.length).fill(0);
  const stack = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const j = stack.pop();
      result[j] = i - j;
    }
    stack.push(i);
  }
  return result;
}
```
> Same monotonic stack as Next Greater Element, but store the distance i - j instead of the value. Time O(n).
---
### ❓ 6. Evaluate Reverse Polish Notation
```js
// Evaluate a postfix expression: (2 + 1) * 3
evalRPN(["2", "1", "+", "3", "*"]); // → 9
```
```js
function evalRPN(tokens) {
  const stack = [];
  const ops = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => Math.trunc(a / b),
  };
  for (const t of tokens) {
    if (t in ops) {
      const b = stack.pop(), a = stack.pop();
      stack.push(ops[t](a, b));
    } else stack.push(Number(t));
  }
  return stack.pop();
}
```
> Numbers go on the stack; an operator pops two (the second pop is the left operand) and pushes the result. Time O(n).
---
### 🎯 Interview Questions
- Stack vs queue with real examples? → Stack (LIFO): undo, browser back, call stack, bracket matching. Queue (FIFO): print jobs, BFS, the event loop's task queue.
- How is the JS call stack related to the stack data structure? → Each function call pushes a frame and each return pops it, so the last called function finishes first; too deep recursion overflows it.
- Why is array.shift() slow for big queues? → It re-indexes every remaining element, O(n). Use a head pointer or a linked list for O(1) dequeue.
- What is a monotonic stack? → A stack kept in increasing or decreasing order, used to find the next greater/smaller element for every item in O(n).
### ✍️ Practice Task
- Solve: Implement Stack using Queues, Remove All Adjacent Duplicates in String, Simplify Path, Largest Rectangle in Histogram (hard).
