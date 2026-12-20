## Lists & Tuples
Lists are the everyday mutable sequence; tuples are their fixed, hashable cousin. List methods, slicing and sorting are used in almost every coding round.
---
### 🔹 List ⭐
> A list is an ordered, mutable collection that can hold items of any type and allows duplicates. Items are accessed by index, starting at 0.
```python
nums = [3, 1, 4, 1, 5]
nums[0], nums[-1]  # → (3, 5)
nums[1:3]  # → [1, 4]
len(nums)  # → 5
4 in nums  # → True
```
---
### 🔹 Adding & Removing Items
```python
items = ["a", "b"]
items.append("c")          # add one item at the end
items.extend(["d", "e"])   # add many items
items.insert(0, "z")       # add at an index
print(items)
items.remove("b")          # remove first matching value (ValueError if missing)
last = items.pop()         # remove and return last item
first = items.pop(0)       # remove and return by index
del items[0]               # delete by index
print(items, last, first)
# ['z', 'a', 'b', 'c', 'd', 'e']
# ['c', 'd'] e z
```
- append(["x", "y"]) adds one nested list; extend(["x", "y"]) adds two items
---
### 🔹 Sorting: sort() vs sorted() ⭐
> list.sort() sorts the list in place and returns None. sorted(iterable) returns a new sorted list and works on any iterable.
```python
scores = [70, 95, 82]
print(sorted(scores), scores)        # original unchanged
scores.sort(reverse=True)
print(scores)

people = [("Ravi", 30), ("Anita", 25), ("Kiran", 35)]
print(sorted(people, key=lambda p: p[1]))       # by age
print(sorted(["banana", "Apple", "cherry"], key=str.lower))
# [70, 82, 95] [70, 95, 82]
# [95, 82, 70]
# [('Anita', 25), ('Ravi', 30), ('Kiran', 35)]
# ['Apple', 'banana', 'cherry']
```
- Python's sort (Timsort) is stable and O(n log n)
---
### 🔹 Other Useful Methods & Functions
```python
nums = [3, 1, 4, 1, 5]
nums.count(1), nums.index(4)  # → (2, 2)
sum(nums), min(nums), max(nums)  # → (14, 1, 5)
list(reversed(nums))  # → [5, 1, 4, 1, 3]
nums.copy() is nums  # → False
```
---
### 🔹 Lists Are References ⭐
```python
a = [1, 2]
b = a          # b points to the SAME list
b.append(3)
print(a)

grid = [[0] * 3] * 2      # ❌ two references to one inner list
grid[0][0] = 9
print(grid)
grid = [[0] * 3 for _ in range(2)]   # ✅ separate inner lists
grid[0][0] = 9
print(grid)
# [1, 2, 3]
# [[9, 0, 0], [9, 0, 0]]
# [[9, 0, 0], [0, 0, 0]]
```
---
### 🔹 Tuple ⭐
> A tuple is an ordered, immutable sequence. Use it for fixed groups of values (coordinates, RGB, records) and as dict keys. Tuples are slightly faster and use less memory than lists.
```python
point = (10, 20)
single = (5,)          # the comma makes a tuple, not the parentheses
type((5)), type(single)  # → (<class 'int'>, <class 'tuple'>)
x, y = point           # unpacking
print(x, y)
first, *rest = [1, 2, 3, 4]   # extended unpacking
print(first, rest)
# 10 20
# 1 [2, 3, 4]
```
---
### 🔹 List vs Tuple
| | List | Tuple |
| Syntax | [1, 2] | (1, 2) |
| Mutable | ✅ Yes | ❌ No |
| Hashable (dict key) | ❌ | ✅ if items are hashable |
| Methods | Many (append, sort...) | count, index |
| Use for | Collections that change | Fixed records, return multiple values |
---
### 🔹 Tuple With a Mutable Item
```python
t = (1, [2, 3])
t[1].append(4)     # allowed: the list inside changes, the tuple still points to it
print(t)
# (1, [2, 3, 4])
```
---
### 🎯 Interview Questions
- Difference between list and tuple? ⭐ → Lists are mutable and have many methods; tuples are immutable, hashable (if their items are) and slightly faster. Use tuples for fixed data.
- Difference between append() and extend()? → append adds its argument as one item; extend adds each item of an iterable.
- Difference between sort() and sorted()? → sort() changes the list in place and returns None; sorted() returns a new list from any iterable.
- Difference between remove(), pop() and del? → remove deletes by value; pop deletes by index and returns the item; del deletes by index or slice.
- Why does [[0] * 3] * 2 cause bugs? → It repeats a reference to the same inner list, so changing one row changes both. Use a comprehension.
- How do you create a one-item tuple? → With a trailing comma: (5,).
### ✍️ Practice Task
- Remove duplicates from a list while keeping order.
- Sort a list of student dicts by marks (descending), then by name.
