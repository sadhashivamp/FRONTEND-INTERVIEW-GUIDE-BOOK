## Linear Algebra & Useful Functions
Matrix multiplication powers machine learning. This topic also covers the handy functions you reach for every day: where, select, digitize, set operations and saving arrays.
---
### 🔹 Element-wise vs Matrix Multiplication ⭐
> * multiplies matching elements. @ (or np.dot / np.matmul) performs matrix multiplication: rows of the first times columns of the second, so the inner dimensions must match: (m, n) @ (n, p) → (m, p).
```python
A = np.array([[1, 2],
              [3, 4]])
B = np.array([[5, 6],
              [7, 8]])
print(A * B)        # element-wise
print(A @ B)        # matrix product
v = np.array([1, 1])
print(A @ v)        # matrix × vector
print(np.dot(np.array([1, 2, 3]), np.array([4, 5, 6])))   # dot product: 4+10+18
# [[ 5 12]
#  [21 32]]
# [[19 22]
#  [43 50]]
# [3 7]
# 32
```
---
### 🔹 Common Linear Algebra
```python
A = np.array([[4.0, 7.0], [2.0, 6.0]])
print(np.linalg.det(A).round(2))          # determinant
print(np.linalg.inv(A).round(2))          # inverse
print((A @ np.linalg.inv(A)).round(2) + 0.0)  # identity (+ 0.0 turns -0. into 0.)
# solve 2x + y = 5 and x + 3y = 10
coef = np.array([[2, 1], [1, 3]])
rhs = np.array([5, 10])
print(np.linalg.solve(coef, rhs))
print(np.linalg.norm(np.array([3, 4])))   # vector length
# 10.0
# [[ 0.6 -0.7]
#  [-0.2  0.4]]
# [[1. 0.]
#  [0. 1.]]
# [1. 3.]
# 5.0
```
---
### 🔹 Linear Regression With NumPy
```python
x = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([3, 5, 7, 9, 11], dtype=float)     # y = 2x + 1
X = np.column_stack([np.ones_like(x), x])       # add a bias column
weights = np.linalg.lstsq(X, y, rcond=None)[0]
print(weights.round(3))                          # [intercept, slope]
print(np.polyfit(x, y, deg=1).round(3))          # [slope, intercept]
# [1. 2.]
# [2. 1.]
```
---
### 🔹 np.where, np.select & np.digitize ⭐
```python
marks = np.array([35, 55, 72, 90])
np.where(marks >= 40, "pass", "fail")  # → array(['fail', 'pass', 'pass', 'pass'], dtype='<U4')
grades = np.select(
    [marks >= 85, marks >= 60, marks >= 40],
    ["A", "B", "C"],
    default="F",
)
print(grades)
bins = [0, 40, 60, 85, 101]
print(np.digitize(marks, bins))              # which bin each value falls in
# ['F' 'C' 'B' 'A']
# [1 2 3 4]
```
---
### 🔹 Set Operations
```python
a = np.array([1, 2, 3, 4])
b = np.array([3, 4, 5])
np.intersect1d(a, b)  # → array([3, 4])
np.union1d(a, b)  # → array([1, 2, 3, 4, 5])
np.setdiff1d(a, b)  # → array([1, 2])
np.isin(a, b)  # → array([False, False,  True,  True])
```
---
### 🔹 Repeating & Tiling
```python
np.repeat(np.array([1, 2]), 3)  # → array([1, 1, 1, 2, 2, 2])
np.tile(np.array([1, 2]), 3)  # → array([1, 2, 1, 2, 1, 2])
```
---
### 🔹 Saving & Loading Arrays
```python
arr = np.arange(6).reshape(2, 3)
np.save("data.npy", arr)                    # binary, fast, keeps dtype/shape
print(np.load("data.npy"))
np.savetxt("data.csv", arr, delimiter=",", fmt="%d")
print(np.loadtxt("data.csv", delimiter=",", dtype=int))
# [[0 1 2]
#  [3 4 5]]
# [[0 1 2]
#  [3 4 5]]
```
---
### 🎯 Interview Questions
- Difference between * and @ in NumPy? ⭐ → * is element-wise multiplication; @ is matrix multiplication (np.matmul).
- What shapes can be matrix-multiplied? → (m, n) @ (n, p) → (m, p): the inner dimensions must match.
- How do you solve a system of linear equations? → np.linalg.solve(A, b); avoid computing the inverse explicitly.
- What does np.select do? → Picks values from a list of choices based on a list of conditions, with a default: a vectorized if/elif/else.
- How do you check which elements of one array exist in another? → np.isin(a, b).
- Difference between np.repeat and np.tile? → repeat repeats each element; tile repeats the whole array.
- What's the difference between .npy and CSV for saving arrays? → .npy is binary, fast and keeps dtype and shape; CSV is human-readable text but slower and loses type information.
### ✍️ Practice Task
- Multiply a (3, 2) matrix by a (2, 4) matrix and check the result shape.
- Fit a straight line to 10 noisy points with np.polyfit and print the slope.
