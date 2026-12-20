## Vectorized Operations & Broadcasting
Vectorization means operating on whole arrays at once instead of looping. Broadcasting is the set of rules that lets arrays of different shapes work together.
---
### 🔹 Vectorization ⭐
> Vectorization is applying an operation to every element of an array in one expression, with the loop running in optimized C. It is faster and shorter than a Python for loop.
```python
prices = np.array([100, 250, 80])
qty = np.array([2, 1, 5])

prices * qty  # → array([200, 250, 400])
(prices * qty).sum()  # → np.int64(850)
prices * 1.18  # → array([118. , 295. ,  94.4])
prices ** 2  # → array([10000, 62500,  6400])
np.sqrt(np.array([4, 9, 16]))  # → array([2., 3., 4.])
```
---
### 🔹 Universal Functions (ufuncs)
> ufuncs are NumPy functions that work element-wise and fast: np.add, np.subtract, np.multiply, np.sqrt, np.exp, np.log, np.abs, np.round, np.maximum and more.
```python
a = np.array([-2.567, 0, 3.14159])
np.abs(a)  # → array([2.567  , 0.     , 3.14159])
np.round(a, 2)  # → array([-2.57,  0.  ,  3.14])
np.exp(np.array([0, 1])).round(3)  # → array([1.   , 2.718])
np.maximum(np.array([1, 5, 3]), np.array([4, 2, 6]))  # → array([4, 5, 6])
np.clip(np.array([-5, 3, 12]), 0, 10)  # → array([ 0,  3, 10])
```
---
### 🔹 Comparison & Logic Element-wise
```python
a = np.array([1, 2, 3])
b = np.array([1, 5, 3])
a == b  # → array([ True, False,  True])
np.array_equal(a, b)  # → False
np.any(a > 2), np.all(a > 0)  # → (np.True_, np.True_)
np.isclose(0.1 + 0.2, 0.3)  # → np.True_
```
---
### 🔹 Broadcasting ⭐
> Broadcasting lets NumPy combine arrays of different shapes by virtually stretching the smaller one, without copying data. Shapes are compared from the right: two dimensions are compatible if they are equal or one of them is 1.
```python
m = np.array([[1, 2, 3],
              [4, 5, 6]])          # shape (2, 3)
print(m + 10)                      # scalar broadcast to every item
print(m + np.array([10, 20, 30]))  # (3,) stretched over each row
print(m + np.array([[100], [200]]))  # (2, 1) stretched across columns
# [[11 12 13]
#  [14 15 16]]
# [[11 22 33]
#  [14 25 36]]
# [[101 102 103]
#  [204 205 206]]
```
```text
(2, 3) + (3,)    → (2, 3) + (1, 3) → OK, row repeated
(2, 3) + (2, 1)  → column repeated → OK
(2, 3) + (2,)    → last dims 3 vs 2 → ❌ error
```
```python
try:
    m + np.array([1, 2])
except ValueError as e:
    print("ValueError:", e)
# ValueError: operands could not be broadcast together with shapes (2,3) (2,) 
```
---
### 🔹 Real Example: Normalizing Columns ⭐
```python
data = np.array([[50, 160],
                 [70, 175],
                 [90, 190]], dtype=float)   # weight, height
mean = data.mean(axis=0)                     # shape (2,)
std = data.std(axis=0)
normalized = (data - mean) / std             # broadcast per column
print(mean, normalized.round(2), sep="\n")
# [ 70. 175.]
# [[-1.22 -1.22]
#  [ 0.    0.  ]
#  [ 1.22  1.22]]
```
- This is exactly what StandardScaler does in machine learning
---
### 🔹 Outer Products With Broadcasting
```python
a = np.array([1, 2, 3])
print(a[:, np.newaxis] * a)     # multiplication table
# [[1 2 3]
#  [2 4 6]
#  [3 6 9]]
```
---
### 🔹 Avoid Python Loops
```python
# ❌ slow
values = np.arange(1, 6)
result = np.empty_like(values)
for i in range(len(values)):
    result[i] = values[i] ** 2 if values[i] % 2 else 0

# ✅ vectorized
fast = np.where(values % 2 == 1, values ** 2, 0)
print(result, fast)
# [ 1  0  9  0 25] [ 1  0  9  0 25]
```
- np.vectorize exists but is only a convenience wrapper around a Python loop; it doesn't make code faster
---
### 🎯 Interview Questions
- What is vectorization? ⭐ → Writing operations on whole arrays instead of loops; the looping happens in compiled C, so it is much faster.
- What is broadcasting? ⭐ → NumPy's rules for operating on arrays with different shapes by virtually expanding dimensions of size 1.
- What are the broadcasting rules? → Compare shapes from the right; dimensions match if equal or one is 1; missing dimensions count as 1. Otherwise a ValueError is raised.
- What is a ufunc? → A universal function that operates element-wise on arrays in fast C code (np.sqrt, np.add, np.exp...).
- Does np.vectorize speed up code? → No, it's a convenience loop; use real NumPy operations, np.where or ufuncs instead.
- How do you compare two arrays for equality? → np.array_equal(a, b) for exact equality, np.allclose(a, b) for floats; a == b gives element-wise results.
### ✍️ Practice Task
- Convert an array of Celsius temperatures to Fahrenheit without a loop.
- Min-max scale each column of a 5x3 matrix to the range 0–1 using broadcasting.
