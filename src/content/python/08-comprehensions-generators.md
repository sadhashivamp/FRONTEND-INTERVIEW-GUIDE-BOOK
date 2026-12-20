## Comprehensions, Iterators & Generators
Comprehensions make loops short and readable; generators produce values lazily so you can process huge data without loading it all into memory.
---
### 🔹 List Comprehension ⭐
> A list comprehension builds a new list in one expression: [expression for item in iterable if condition]. It is usually faster and clearer than a loop with append.
```python
nums = [1, 2, 3, 4, 5, 6]
[n * n for n in nums]  # → [1, 4, 9, 16, 25, 36]
[n for n in nums if n % 2 == 0]  # → [2, 4, 6]
["even" if n % 2 == 0 else "odd" for n in nums[:3]]  # → ['odd', 'even', 'odd']
[(r, c) for r in range(2) for c in range(2)]  # → [(0, 0), (0, 1), (1, 0), (1, 1)]
[x for row in [[1, 2], [3, 4]] for x in row]  # → [1, 2, 3, 4]
```
- if after the for filters items; if-else before the for chooses the value
- Keep it readable: more than two levels → use a normal loop
---
### 🔹 Dict & Set Comprehensions
```python
words = ["apple", "kiwi", "banana"]
{w: len(w) for w in words}  # → {'apple': 5, 'kiwi': 4, 'banana': 6}
{len(w) for w in words}  # → {4, 5, 6}
```
---
### 🔹 Iterable vs Iterator ⭐
> An iterable is anything you can loop over (list, str, dict, file); it has __iter__(). An iterator is the object that produces values one at a time with __next__() and remembers its position; it raises StopIteration when finished.
```python
nums = [10, 20]
it = iter(nums)        # get an iterator from an iterable
print(next(it), next(it))
try:
    next(it)
except StopIteration:
    print("finished")
# 10 20
# finished
```
- A for loop calls iter() once and next() repeatedly until StopIteration
---
### 🔹 Generator Function (yield) ⭐
> A generator is a function that uses yield to produce a sequence of values lazily. Each next() runs the function until the next yield and pauses there, keeping its local state. It uses almost no memory because values are created on demand.
```python
def countdown(n):
    while n > 0:
        yield n
        n -= 1

gen = countdown(3)
print(next(gen))
print(list(gen))      # the rest; a generator can be consumed only once
print(list(gen))
# 3
# [2, 1]
# []
```
---
### 🔹 Generator Expressions
```python
import sys
squares_list = [n * n for n in range(1_000_000)]
squares_gen = (n * n for n in range(1_000_000))
print(sys.getsizeof(squares_list) > 1_000_000, sys.getsizeof(squares_gen) < 500)
print(sum(n * n for n in range(5)))   # no extra brackets needed inside a call
# True True
# 30
```
---
### 🔹 Real Use: Reading a Huge File Lazily
```py
def read_large_file(path):
    with open(path) as f:
        for line in f:            # files are lazy iterators too
            yield line.strip()

errors = (line for line in read_large_file("server.log") if "ERROR" in line)
for line in errors:
    print(line)
```
---
### 🔹 yield from & Pipelines
```python
def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)
        else:
            yield item

print(list(flatten([1, [2, [3, 4]], 5])))
# [1, 2, 3, 4, 5]
```
---
### 🔹 Useful Iteration Tools
```python
list(enumerate(["a", "b"], start=1))  # → [(1, 'a'), (2, 'b')]
list(zip([1, 2, 3], "ab"))  # → [(1, 'a'), (2, 'b')]
any(n > 4 for n in [1, 5]), all(n > 0 for n in [1, -1])  # → (True, False)
import itertools
list(itertools.islice(itertools.count(10), 3))  # → [10, 11, 12]
```
---
### ⚖️ List vs Generator
| | List comprehension | Generator expression |
| Syntax | [x for x in data] | (x for x in data) |
| Memory | Stores all items | One item at a time |
| Reuse | Iterate many times | Once only |
| Indexing / len() | ✅ | ❌ |
| Best for | Small data you reuse | Big or infinite streams, pipelines |
---
### 🎯 Interview Questions
- What is a list comprehension? → A concise expression to build a list from an iterable with optional filtering: [f(x) for x in xs if cond].
- Difference between iterable and iterator? ⭐ → An iterable can produce an iterator (has __iter__); an iterator produces values with __next__ and keeps its position.
- What is a generator? Why use one? ⭐ → A function with yield that produces values lazily and pauses between them. Saves memory for large or infinite sequences.
- Difference between yield and return? → return ends the function and sends back one value; yield sends a value and pauses, resuming on the next next() call.
- Can you iterate a generator twice? → No, it's exhausted after one pass; create a new one.
- Difference between a list comprehension and a generator expression? → Square brackets build the whole list in memory; parentheses create a lazy generator.
### ✍️ Practice Task
- Write a generator that yields Fibonacci numbers forever, and take the first 10 with itertools.islice.
- Rewrite three for-append loops from your code as comprehensions.
