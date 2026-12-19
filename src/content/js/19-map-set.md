## Map, Set, WeakMap, WeakSet 🆕
ES6 added new collection types. Map stores key-value pairs with any type of key, and Set stores only unique values. WeakMap and WeakSet are special versions that allow garbage collection.
---
### 🔹 Map
> A Map is a collection of key-value pairs where the key can be any type (object, function, number, string). It remembers the insertion order and has a size property.
```js
const map = new Map();
map.set("name", "Chinna");
map.set(1, "one");
const objKey = { id: 1 };
map.set(objKey, "object as key");

map.get("name"); // "Chinna"
map.has(1); // true
map.delete(1);
map.size; // 2
for (const [key, value] of map) console.log(key, value);
```
---
### 🔹 Map vs Object ⭐
| Feature | Map | Object |
| Key types | Any type | Only string / symbol |
| Order | Insertion order kept | Mostly kept, with rules |
| Size | map.size | Object.keys(obj).length |
| Iteration | Directly iterable | Needs Object.keys / entries |
| Performance | Better for frequent add/remove | Good for fixed structure |
---
### 🔹 Set
> A Set is a collection of unique values. If we add a duplicate value, it is ignored.
```js
const set = new Set([1, 2, 2, 3]);
set.add(4);
set.has(2); // true
set.delete(1);
set.size; // 3

// ⭐ Remove duplicates from an array
const unique = [...new Set([1, 1, 2, 3, 3])]; // [1, 2, 3]
```
---
### 🔹 WeakMap
> A WeakMap is like a Map, but its keys must be objects and they are held weakly. If there is no other reference to a key object, it can be garbage collected along with its value. WeakMap is not iterable and has no size.
```js
const wm = new WeakMap();
let user = { name: "A" };
wm.set(user, "private data");
user = null; // object can now be garbage collected
```
- Use case: storing private data or cache linked to DOM elements / objects without causing memory leaks.
---
### 🔹 WeakSet
> A WeakSet stores only objects, holds them weakly, and is not iterable. It is used to mark or track objects without stopping them from being garbage collected.
```js
const visited = new WeakSet();
const node = {};
visited.add(node);
visited.has(node); // true
```
---
### 🔹 Map / Set vs WeakMap / WeakSet
| | Map / Set | WeakMap / WeakSet |
| Keys / values | Any type | Only objects |
| Garbage collection | Prevents GC | Allows GC |
| Iterable | ✅ Yes | ❌ No |
| size | ✅ Yes | ❌ No |
---
### 🎯 Interview Questions
- What is the difference between Map and Object?
- What is the difference between Set and Array?
- How do you remove duplicates from an array?
- What is WeakMap and when do you use it?
- Why are WeakMap and WeakSet not iterable?
### ✍️ Practice Task
- Count the frequency of each word in a sentence using a Map.
- Find common elements of two arrays using a Set.
