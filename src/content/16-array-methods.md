## Array Methods
Array methods are built-in functions used to add, remove, search, transform, and manipulate array elements.
---
### 🔹 map()
> map() creates a new array by applying a callback function to each element.
```js
const numbers = [1, 2, 3];
const result = numbers.map((num) => num * 2);
console.log(result); // [2, 4, 6]
```
---
### 🔹 filter()
> filter() creates a new array containing only the elements that satisfy a condition.
```js
const numbers = [1, 2, 3, 4, 5, 6];
const even = numbers.filter((num) => num % 2 === 0);
console.log(even); // [2, 4, 6]
```
---
### 🔹 reduce()
> reduce() reduces an array to a single value by applying a callback function.
```js
const numbers = [1, 2, 3, 4];
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 10
```
---
### 🔹 forEach()
> forEach() executes a callback function for each array element but does not return a new array.
```js
const numbers = [1, 2, 3];
numbers.forEach((num) => {
  console.log(num); // 1 2 3
});
```
---
### 🔹 find()
> find() returns the first element that satisfies a condition.
```js
const users = [{ id: 1 }, { id: 2 }, { id: 3 }];
const user = users.find((user) => user.id === 2);
console.log(user); // { id: 2 }
```
---
### 🔹 findIndex()
> findIndex() returns the index of the first element that satisfies a condition.
```js
const numbers = [10, 20, 30];
console.log(numbers.findIndex((num) => num === 20)); // 1
```
---
### 🔹 some()
> some() returns true if at least one element satisfies the condition.
```js
const numbers = [1, 3, 5, 6];
console.log(numbers.some((num) => num % 2 === 0)); // true
```
---
### 🔹 every()
> every() returns true only if all elements satisfy the condition.
```js
const numbers = [2, 4, 6];
console.log(numbers.every((num) => num % 2 === 0)); // true
```
---
### 🔹 includes()
> includes() checks whether an array contains a specified value.
```js
const fruits = ["Apple", "Mango", "Orange"];
console.log(fruits.includes("Mango")); // true
```
---
### 🔹 indexOf()
> indexOf() returns the index of the first occurrence of a specified value.
```js
const fruits = ["Apple", "Mango", "Orange"];
console.log(fruits.indexOf("Orange")); // 2
```
---
### 🔹 push() & pop()
> push() adds one or more elements to the end of an array. pop() removes the last element from an array.
```js
const numbers = [1, 2];
numbers.push(3); // [1, 2, 3]
numbers.pop(); // [1, 2]
console.log(numbers); // [1, 2]
```
---
### 🔹 shift() & unshift()
> shift() removes the first element from an array. unshift() adds one or more elements to the beginning of an array.
```js
const numbers = [2, 3];
numbers.unshift(1); // [1, 2, 3]
numbers.shift(); // [2, 3]
console.log(numbers); // [2, 3]
```
---
### 🔹 slice()
> slice() returns a shallow copy of a portion of an array without modifying the original array.
```js
const numbers = [1, 2, 3, 4, 5];
console.log(numbers.slice(1, 4)); // [2, 3, 4]
```
---
### 🔹 splice()
> splice() adds, removes, or replaces elements by modifying the original array.
```js
const numbers = [1, 2, 3, 4];
numbers.splice(1, 2);
console.log(numbers); // [1, 4]
```
---
### 🔹 concat()
> concat() combines two or more arrays and returns a new array.
```js
const arr1 = [1, 2];
const arr2 = [3, 4];
console.log(arr1.concat(arr2)); // [1, 2, 3, 4]
```
---
### 🔹 join()
> join() converts all array elements into a string.
```js
const fruits = ["Apple", "Mango", "Orange"];
console.log(fruits.join(", ")); // Apple, Mango, Orange
```
---
### 🔹 sort()
> sort() sorts the elements of an array.
```js
const numbers = [4, 2, 5, 1];
numbers.sort((a, b) => a - b);
console.log(numbers); // [1, 2, 4, 5]
```
---
### 🔹 reverse()
> reverse() reverses the order of elements in the original array.
```js
const numbers = [1, 2, 3];
numbers.reverse();
console.log(numbers); // [3, 2, 1]
```
---
### 🔹 flat()
> flat() flattens nested arrays into a single array.
```js
const arr = [1, [2, [3, 4]]];
console.log(arr.flat(2)); // [1, 2, 3, 4]
```
---
### 🔹 flatMap()
> flatMap() maps each element and then flattens the result by one level.
```js
const numbers = [1, 2, 3];
const result = numbers.flatMap((num) => [num, num * 2]);
console.log(result); // [1, 2, 2, 4, 3, 6]
```
---
### 🔹 sort() Default Pitfall ⭐
> Without a compare function, sort() converts items to strings and sorts them alphabetically, so numbers sort wrongly. Always pass (a, b) => a - b for numbers. sort() also changes the original array.
```js
[10, 1, 5, 100].sort(); // [1, 10, 100, 5] ❌ string order
[10, 1, 5, 100].sort((a, b) => a - b); // [1, 5, 10, 100] ✅ ascending
[10, 1, 5, 100].sort((a, b) => b - a); // [100, 10, 5, 1] descending

const users = [{ name: "B", age: 30 }, { name: "A", age: 25 }];
users.sort((a, b) => a.name.localeCompare(b.name)); // by name
```
---
### 🔹 Array.from(), Array.of() & fill()
> Array.from() creates an array from an iterable or array-like value (NodeList, string, Set) and can map at the same time. Array.of() creates an array from its arguments. fill() fills slots with one value.
```js
Array.from("abc"); // ["a", "b", "c"]
Array.from(new Set([1, 1, 2])); // [1, 2]
Array.from({ length: 3 }, (_, i) => i + 1); // [1, 2, 3]
Array.of(7); // [7] (new Array(7) makes 7 empty slots!)
new Array(3).fill(0); // [0, 0, 0]
```
---
### 🔹 Array.isArray()
> typeof [] returns "object", so use Array.isArray() to check for arrays.
```js
Array.isArray([1, 2]); // true
Array.isArray({ length: 2 }); // false
```
---
### 🔹 Non-mutating Versions 🆕
> ES2023 added copies of mutating methods that return a new array and leave the original unchanged: toSorted(), toReversed(), toSpliced() and with(). Useful in React state updates.
```js
const nums = [3, 1, 2];
const sorted = nums.toSorted(); // [1, 2, 3]
nums; // [3, 1, 2] → unchanged
nums.with(0, 99); // [99, 1, 2]
nums.findLast((n) => n > 1); // 2
```
---
### ⚖️ Mutating vs Non-mutating Methods
| Mutate the original | Return a new array |
| push, pop, shift, unshift | map, filter, slice, concat |
| splice, sort, reverse | flat, flatMap, toSorted, toReversed |
| fill, copyWithin | toSpliced, with |
---
### ⚖️ map() vs filter() vs reduce()
| Method | Returns | Use Case |
| map() | New Array | Transform data |
| filter() | New Array | Filter data |
| reduce() | Single Value | Sum, Count, Group |
---
### ⚖️ slice() vs splice()
| slice() | splice() |
| Doesn't modify original array | Modifies original array |
| Returns a new array | Adds/Removes elements |
---
### ⚖️ find() vs filter()
| find() | filter() |
| Returns first matching element | Returns all matching elements |
| Returns object/value | Returns array |
---
### 🎯 Interview Questions
- Difference between map and forEach? → map returns a new array; forEach returns undefined and is used for side effects.
- Difference between slice and splice? → slice copies a part without changing the array; splice changes the original.
- Why does [10, 1, 5].sort() give [1, 10, 5]? → Default sort compares strings; pass (a, b) => a - b.
- Which array methods mutate the original array? → push, pop, shift, unshift, splice, sort, reverse, fill.
- How do you remove duplicates from an array? → [...new Set(arr)]
- How do you check if a value is an array? → Array.isArray(value)
- Difference between find and filter? → find returns the first match; filter returns an array of all matches.
### ✍️ Practice Task
- Use reduce to count how many times each fruit appears in an array.
- Sort an array of products by price, then by name.
- Get the total price of a cart with reduce.
- Flatten [1, [2, [3, [4]]]] fully with flat(Infinity).
