## Creating Arrays
NumPy has a function for every common starting point: zeros, ones, ranges, evenly spaced values, identity matrices and random data.
---
### 🔹 From Python Data
```python
np.array([1, 2, 3])  # → array([1, 2, 3])
np.array([1, 2, 3], dtype=float)  # → array([1., 2., 3.])
np.array([[1, 2], [3, 4]]).shape  # → (2, 2)
```
---
### 🔹 Filled Arrays ⭐
```python
print(np.zeros(3))
print(np.ones((2, 3), dtype=int))
print(np.full((2, 2), 7))
print(np.eye(3))                 # identity matrix
print(np.zeros_like(np.array([[1, 2], [3, 4]])))
# [0. 0. 0.]
# [[1 1 1]
#  [1 1 1]]
# [[7 7]
#  [7 7]]
# [[1. 0. 0.]
#  [0. 1. 0.]
#  [0. 0. 1.]]
# [[0 0]
#  [0 0]]
```
- np.empty(shape) allocates without initializing (fast, but contains garbage values)
---
### 🔹 Ranges: arange vs linspace ⭐
> arange(start, stop, step) works like range and excludes stop. linspace(start, stop, num) returns num evenly spaced values and includes stop by default.
```python
np.arange(5)  # → array([0, 1, 2, 3, 4])
np.arange(2, 10, 3)  # → array([2, 5, 8])
np.arange(0, 1, 0.25)  # → array([0.  , 0.25, 0.5 , 0.75])
np.linspace(0, 1, 5)  # → array([0.  , 0.25, 0.5 , 0.75, 1.  ])
np.linspace(0, 10, 3, dtype=int)  # → array([ 0,  5, 10])
```
- Prefer linspace for float steps: arange with floats can give an unexpected count due to rounding
---
### 🔹 Random Arrays
```python
rng = np.random.default_rng(seed=42)       # modern, reproducible generator
print(rng.integers(1, 7, size=5))          # dice rolls
print(rng.random(3).round(3))              # floats in [0, 1)
print(rng.normal(loc=50, scale=10, size=3).round(1))
print(rng.choice(["red", "green", "blue"], size=4))
arr = np.arange(6)
rng.shuffle(arr)
print(arr)
# [1 5 4 3 3]
# [0.697 0.094 0.976]
# [51.3 46.8 49.8]
# ['blue' 'blue' 'green' 'green']
# [0 5 4 2 1 3]
```
- Same seed → same numbers, important for reproducible experiments
- Older code uses np.random.seed() and np.random.rand(); default_rng is the recommended API
---
### 🔹 Copying and Converting
```python
a = np.array([1, 2, 3])
b = a.copy()
b[0] = 99
print(a, b)
print(a.tolist(), type(a.tolist()))
print(np.asarray([4, 5]))
# [1 2 3] [99  2  3]
# [1, 2, 3] <class 'list'>
# [4 5]
```
---
### 🔹 Grids with meshgrid
```python
x = np.array([1, 2, 3])
y = np.array([10, 20])
X, Y = np.meshgrid(x, y)
print(X)
print(Y)
# [[1 2 3]
#  [1 2 3]]
# [[10 10 10]
#  [20 20 20]]
```
---
### 🎯 Interview Questions
- Difference between np.arange and np.linspace? ⭐ → arange uses a step and excludes the stop; linspace uses a number of points and includes the stop.
- How do you create an identity matrix? → np.eye(n) (or np.identity(n)).
- Difference between np.zeros and np.empty? → zeros fills with 0; empty only allocates memory, so values are whatever was there (faster, but must be overwritten).
- How do you make random results reproducible? → Use a seed: rng = np.random.default_rng(42) (or np.random.seed(42) in older code).
- How do you convert an array back to a list? → arr.tolist().
### ✍️ Practice Task
- Create a 5x5 matrix with 1s on the border and 0s inside.
- Generate 1,000 normal random values with mean 0 and std 1 and check their mean and std.
