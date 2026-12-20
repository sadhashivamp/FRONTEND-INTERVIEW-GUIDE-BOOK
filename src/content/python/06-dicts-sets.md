## Dictionaries & Sets
Dictionaries map keys to values with O(1) average lookups; sets store unique items. Together they solve most counting and "have I seen this?" problems.
---
### 🔹 Dictionary ⭐
> A dict is a mutable collection of key-value pairs with fast (average O(1)) lookup by key. Keys must be unique and hashable (immutable); values can be anything. Since Python 3.7, dicts keep insertion order.
```python
student = {"name": "Chinna", "age": 28, "skills": ["React", "Python"]}
student["name"]  # → 'Chinna'
student.get("city")  # → None
student.get("city", "Hyderabad")  # → 'Hyderabad'
student["city"] = "Hyderabad"   # add / update
print(len(student), "age" in student)
# 4 True
```
- d["missing"] raises KeyError; d.get("missing") returns None
---
### 🔹 Looping & Methods
```python
prices = {"apple": 120, "mango": 80}
for fruit, price in prices.items():
    print(fruit, price)
print(list(prices.keys()), list(prices.values()))
prices.update({"kiwi": 60, "apple": 100})
removed = prices.pop("mango")
print(prices, removed)
prices.setdefault("grape", 90)    # adds only if missing
print(prices)
# apple 120
# mango 80
# ['apple', 'mango'] [120, 80]
# {'apple': 100, 'kiwi': 60} 80
# {'apple': 100, 'kiwi': 60, 'grape': 90}
```
---
### 🔹 Counting & Grouping Patterns ⭐
```python
words = ["a", "b", "a", "c", "a"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)

from collections import Counter, defaultdict
print(Counter(words).most_common(1))

groups = defaultdict(list)
for name in ["Ravi", "Anita", "Rahul"]:
    groups[name[0]].append(name)
print(dict(groups))
# {'a': 3, 'b': 1, 'c': 1}
# [('a', 3)]
# {'R': ['Ravi', 'Rahul'], 'A': ['Anita']}
```
---
### 🔹 Merging Dicts
```python
a = {"x": 1, "y": 2}
b = {"y": 20, "z": 30}
{**a, **b}  # → {'x': 1, 'y': 20, 'z': 30}
a | b  # → {'x': 1, 'y': 20, 'z': 30}
```
- On duplicate keys, the right-hand dict wins
---
### 🔹 Dict Comprehension
```python
squares = {n: n * n for n in range(1, 5)}
print(squares)
inverted = {v: k for k, v in squares.items()}
print(inverted)
# {1: 1, 2: 4, 3: 9, 4: 16}
# {1: 1, 4: 2, 9: 3, 16: 4}
```
---
### 🔹 Set ⭐
> A set is an unordered collection of unique, hashable items. Membership tests are O(1) on average, and sets support math operations like union and intersection.
```python
s = {3, 1, 3, 2}
print(s)                 # duplicates removed
s.add(4)
s.discard(10)            # no error if missing (remove() would raise KeyError)
print(2 in s)
empty = set()            # {} is an empty DICT, not a set
print(type({}), type(empty))
# {1, 2, 3}
# True
# <class 'dict'> <class 'set'>
```
---
### 🔹 Set Operations
```python
a = {1, 2, 3, 4}
b = {3, 4, 5}
a | b  # → {1, 2, 3, 4, 5}
a & b  # → {3, 4}
a - b  # → {1, 2}
a ^ b  # → {1, 2, 5}
{1, 2} <= a  # → True
```
---
### 🔹 Hashable Keys
```python
locations = {(17.38, 78.48): "Hyderabad"}   # tuple key works
try:
    bad = {[1, 2]: "x"}
except TypeError as e:
    print("TypeError:", e)
# TypeError: unhashable type: 'list'
```
- frozenset is an immutable set, so it can be a dict key or a set item
---
### ⚖️ list vs tuple vs set vs dict
| | Ordered | Mutable | Duplicates | Lookup |
| list | ✅ | ✅ | ✅ | O(n) search |
| tuple | ✅ | ❌ | ✅ | O(n) search |
| set | ❌ | ✅ | ❌ | O(1) membership |
| dict | ✅ (3.7+) | ✅ | Keys unique | O(1) by key |
---
### 🎯 Interview Questions
- What can be a dictionary key? → Any hashable (immutable) object: str, int, float, tuple of hashables, frozenset. Lists, dicts and sets can't.
- Difference between d[key] and d.get(key)? → d[key] raises KeyError if missing; get returns None or a default.
- Are dictionaries ordered? → Yes, since Python 3.7 they keep insertion order (guaranteed by the language).
- How is dict lookup O(1)? → Keys are hashed to find a slot in a hash table directly; collisions make the worst case O(n).
- How do you remove duplicates from a list? → list(set(items)) (order lost) or list(dict.fromkeys(items)) (order kept).
- What's the difference between remove() and discard() on a set? → remove raises KeyError if the item is missing; discard doesn't.
- How do you create an empty set? → set(); {} creates an empty dict.
### ✍️ Practice Task
- Count character frequency in a string with a dict, then with Counter.
- Find common elements between two lists using sets.
