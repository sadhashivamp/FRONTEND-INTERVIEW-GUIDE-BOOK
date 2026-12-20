## Copies vs Views & Performance
Knowing when NumPy shares memory prevents nasty bugs, and a few habits keep your code fast with large data.
---
### 🔹 View vs Copy ⭐
> A view is a new array object that looks at the same memory as the original, so changes show up in both. A copy has its own memory. Basic slicing, reshape, ravel and transpose usually return views; fancy indexing, boolean masks, flatten and .copy() return copies.
```python
a = np.arange(6)
v = a[1:4]           # view
c = a[[1, 2, 3]]     # copy (fancy indexing)
v[0] = 100
c[1] = -1
print(a)
print(np.shares_memory(a, v), np.shares_memory(a, c))
print(v.base is a)   # a view keeps a reference to its base array
# [  0 100   2   3   4   5]
# True False
# True
```
| Operation | Returns |
| a[1:4], a[:, 0] | View |
| a.reshape(...), a.T, a.ravel() | View (when possible) |
| a[[0, 2]], a[a > 0] | Copy |
| a.flatten(), a.copy() | Copy |
| a + 1, np.sort(a) | New array |
---
### 🔹 The Classic Bug
```python
data = np.array([10, 20, 30, 40])
top = data[:2]            # view
top *= 0                  # "just changing top"
print(data)               # original changed too!
# [ 0  0 30 40]
```
- Use .copy() when you plan to modify a slice independently
---
### 🔹 In-place Operations Save Memory
```python
a = np.ones(5)
b = a              # same object
a += 1             # in place: b sees it
a = a + 1          # new array: b doesn't
print(a, b)
# [3. 3. 3. 3. 3.] [2. 2. 2. 2. 2.]
```
---
### 🔹 Choosing the Right dtype
```python
big = np.ones(1_000_000, dtype=np.float64)
small = big.astype(np.float32)
print(big.nbytes // 1_000_000, "MB vs", small.nbytes // 1_000_000, "MB")
print(np.iinfo(np.int8).min, np.iinfo(np.int8).max)
overflow = np.array([127], dtype=np.int8) + np.int8(1)
print(overflow)            # wraps around silently
# 8 MB vs 4 MB
# -128 127
# [-128]
```
- Smaller dtypes halve memory, but watch for overflow and precision loss
---
### 🔹 Performance Tips ⭐
- Vectorize: replace Python loops with array operations, ufuncs, np.where, broadcasting
- Avoid growing arrays in a loop (np.append copies every time); preallocate with np.zeros or build a list then convert once
- Use aggregation methods (sum, mean) with axis instead of loops over rows
- Use views instead of copies when you don't need independent data
- Use float32 / smaller ints for big datasets when precision allows
- Profile with %timeit in Jupyter before optimizing
```python
import time
t = time.perf_counter()
grow = np.array([])
for i in range(5000):
    grow = np.append(grow, i)      # copies the whole array each time
slow = time.perf_counter() - t

t = time.perf_counter()
pre = np.zeros(5000)
for i in range(5000):
    pre[i] = i
fast = time.perf_counter() - t
print("preallocating is faster:", fast < slow)
# preallocating is faster: True
```
---
### 🎯 Interview Questions
- Difference between a view and a copy? ⭐ → A view shares memory with the original (changes propagate); a copy has its own data.
- Which operations return views? → Basic slicing, reshape, transpose and ravel (when possible). Fancy/boolean indexing and flatten return copies.
- How can you check if two arrays share memory? → np.shares_memory(a, b), or check arr.base.
- Why is np.append in a loop slow? → It allocates a new array and copies everything on every call (O(n²) overall). Preallocate or collect in a list.
- How do you reduce memory usage of large arrays? → Use smaller dtypes (float32, int32/int16), views instead of copies, and in-place operations.
- What happens when an int8 array overflows? → It wraps around silently (127 + 1 → -128).
### ✍️ Practice Task
- Write code that accidentally modifies an original array through a slice, then fix it.
- Compare the memory of a 1000x1000 array as float64, float32 and float16.
