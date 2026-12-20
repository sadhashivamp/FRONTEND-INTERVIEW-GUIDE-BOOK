## Memory, Copying & Concurrency
How Python stores objects, why copies surprise people, how garbage collection works, and what the GIL means for threads. These separate intermediate from beginner answers.
---
### 🔹 Names Point to Objects ⭐
> In Python, variables are names bound to objects. Assignment never copies data; it makes another name point to the same object. Objects carry a reference count and are freed when nothing refers to them.
```python
a = [1, 2, 3]
b = a               # same object, two names
b.append(4)
print(a, a is b)
# [1, 2, 3, 4] True
```
---
### 🔹 Shallow Copy vs Deep Copy ⭐
> A shallow copy creates a new outer container but shares the inner objects. A deep copy recursively copies everything, so nested objects are independent.
```python
import copy

original = {"name": "Chinna", "skills": ["React", "Python"]}
shallow = copy.copy(original)          # also: dict(original), original.copy(), list[:]
deep = copy.deepcopy(original)

shallow["skills"].append("SQL")        # inner list is shared with original
shallow["name"] = "Ravi"               # top-level change doesn't affect original
print(original)
print(deep)
# {'name': 'Chinna', 'skills': ['React', 'Python', 'SQL']}
# {'name': 'Chinna', 'skills': ['React', 'Python']}
```
| | Assignment (b = a) | Shallow copy | Deep copy |
| New outer object | ❌ | ✅ | ✅ |
| New inner objects | ❌ | ❌ shared | ✅ |
| Typical tools | = | copy.copy, .copy(), [:] | copy.deepcopy |
---
### 🔹 Passing Mutable Objects to Functions
```python
def add_tax(prices):
    prices.append(0)            # mutates the caller's list
def reset(prices):
    prices = []                 # rebinds the local name only

p = [100, 200]
add_tax(p)
reset(p)
print(p)
# [100, 200, 0]
```
---
### 🔹 Garbage Collection
> CPython frees memory mainly by reference counting: when an object's count drops to zero it is destroyed. A cyclic garbage collector (gc module) also finds groups of objects that reference each other but are unreachable.
```python
import sys
x = []
print(sys.getrefcount(x))      # includes the temporary reference from the call
# 2
```
---
### 🔹 Interning & Caching
```python
a = 256; b = 256
print(a is b)            # small ints -5..256 are cached
s1 = "hello"; s2 = "hello"
print(s1 is s2)          # short identifier-like strings are often interned
# True
# True
```
- Implementation details: always compare values with ==
---
### 🔹 The GIL (Global Interpreter Lock) ⭐
> The GIL is a lock in CPython that lets only one thread execute Python bytecode at a time. Threads still help for I/O-bound work (network, files) because the GIL is released while waiting, but CPU-bound work doesn't speed up with threads. Python 3.13 added an optional free-threaded build without the GIL.
| Work type | Best tool | Why |
| I/O-bound (APIs, files, DB) | threading or asyncio | Waiting releases the GIL |
| CPU-bound (math, image processing) | multiprocessing | Separate processes, each with its own GIL |
| Numeric arrays | NumPy / Pandas | Heavy loops run in C, outside the GIL |
---
### 🔹 Threads, Processes & asyncio
```python
from concurrent.futures import ThreadPoolExecutor
import time

def fake_download(n):
    time.sleep(0.2)               # I/O wait
    return f"file{n}"

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=5) as pool:
    results = list(pool.map(fake_download, range(5)))
print(results, "parallel:", time.perf_counter() - start < 0.5)
# ['file0', 'file1', 'file2', 'file3', 'file4'] parallel: True
```
```python
import asyncio

async def fetch(n):
    await asyncio.sleep(0.1)      # non-blocking wait
    return n * 10

async def main():
    return await asyncio.gather(fetch(1), fetch(2), fetch(3))

print(asyncio.run(main()))
# [10, 20, 30]
```
---
### 🔹 __slots__ (Memory Saving)
```python
class Point:
    __slots__ = ("x", "y")        # no per-instance __dict__, less memory
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Point(1, 2)
try:
    p.z = 3
except AttributeError as e:
    print("AttributeError:", e)
# AttributeError: 'Point' object has no attribute 'z' and no __dict__ for setting new attributes
```
---
### 🎯 Interview Questions
- Difference between shallow copy and deep copy? ⭐ → A shallow copy duplicates only the outer object and shares nested objects; a deep copy duplicates everything recursively.
- Does assignment copy a list? → No, it creates another reference to the same list.
- How does Python manage memory? → Private heap managed by the interpreter, reference counting to free objects immediately, plus a cyclic garbage collector for reference cycles.
- What is the GIL? ⭐ → A CPython lock allowing one thread to run Python bytecode at a time. It limits CPU-bound threading but not I/O-bound work.
- Threading vs multiprocessing vs asyncio? ⭐ → Threads for I/O-bound concurrency; multiprocessing for CPU-bound parallelism across cores; asyncio for many concurrent I/O tasks in one thread with async/await.
- Why is NumPy fast despite the GIL? → Its operations run in optimized C code on whole arrays and can release the GIL.
- What is __slots__? → A class attribute listing allowed attributes; it removes the per-instance __dict__ to save memory and blocks new attributes.
### ✍️ Practice Task
- Show a bug caused by a shallow copy of a nested list, then fix it with deepcopy.
- Time downloading 10 URLs sequentially vs with ThreadPoolExecutor.
