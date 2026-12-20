## Shape, dtype & Reshaping
Most NumPy errors are shape errors. Learn to reshape, flatten, transpose, stack and split arrays confidently.
---
### 🔹 dtype (Data Type) ⭐
> Every ndarray has a single dtype that defines how each item is stored: int64, float64, bool, complex, str (<U), object, datetime64 and more. Smaller dtypes (int8, float32) save memory.
```python
a = np.array([1, 2, 3])
a.dtype  # → dtype('int64')
a.astype(np.float32).dtype  # → dtype('float32')
np.array([1.7, 2.9]).astype(int)  # → array([1, 2])
np.array([0, 1, 2]).astype(bool)  # → array([False,  True,  True])
np.array([1, 2], dtype=np.int8).nbytes  # → 2
```
- astype() returns a new array; float → int truncates toward zero
---
### 🔹 reshape ⭐
> reshape changes the shape without changing the data. The total number of items must stay the same; -1 lets NumPy work out one dimension.
```python
a = np.arange(12)
print(a.reshape(3, 4))
print(a.reshape(2, -1).shape)    # -1 → 6
print(a.reshape(-1, 1).shape)    # column vector
try:
    a.reshape(5, 2)
except ValueError as e:
    print("ValueError:", e)
# [[ 0  1  2  3]
#  [ 4  5  6  7]
#  [ 8  9 10 11]]
# (2, 6)
# (12, 1)
# ValueError: cannot reshape array of size 12 into shape (5,2)
```
---
### 🔹 Flatten vs Ravel
```python
m = np.array([[1, 2], [3, 4]])
flat = m.flatten()       # always a copy
rav = m.ravel()          # a view when possible (faster)
flat[0] = 100
rav[1] = 200
print(m)
# [[  1 200]
#  [  3   4]]
```
---
### 🔹 Transpose & Adding Axes
```python
m = np.arange(6).reshape(2, 3)
print(m.T)                       # swap rows and columns
v = np.array([1, 2, 3])
print(v[np.newaxis, :].shape, v[:, np.newaxis].shape)   # (1, 3) and (3, 1)
print(np.expand_dims(v, axis=0).shape, np.squeeze(np.zeros((1, 3, 1))).shape)
# [[0 3]
#  [1 4]
#  [2 5]]
# (1, 3) (3, 1)
# (1, 3) (3,)
```
---
### 🔹 Joining Arrays ⭐
```python
a = np.array([[1, 2], [3, 4]])
b = np.array([[5, 6]])
print(np.concatenate([a, b], axis=0))      # add rows
print(np.vstack([a, b]))                   # same as above
print(np.hstack([a, np.array([[9], [9]])]))  # add a column
print(np.stack([np.array([1, 2]), np.array([3, 4])]))  # new axis
# [[1 2]
#  [3 4]
#  [5 6]]
# [[1 2]
#  [3 4]
#  [5 6]]
# [[1 2 9]
#  [3 4 9]]
# [[1 2]
#  [3 4]]
```
- concatenate joins along an existing axis; stack creates a new axis
---
### 🔹 Splitting Arrays
```python
a = np.arange(10)
print(np.split(a, 2))
print(np.array_split(a, 3))      # allows unequal pieces
# [array([0, 1, 2, 3, 4]), array([5, 6, 7, 8, 9])]
# [array([0, 1, 2, 3]), array([4, 5, 6]), array([7, 8, 9])]
```
---
### 🔹 Understanding Axes ⭐
> Axis 0 runs down the rows (vertical), axis 1 runs across the columns (horizontal). An operation "along axis 0" collapses the rows and gives one result per column.
```text
          axis 1 →
        [[1, 2, 3],     axis 0
         [4, 5, 6]]       ↓
sum(axis=0) → [5, 7, 9]    (one per column)
sum(axis=1) → [6, 15]      (one per row)
```
---
### 🎯 Interview Questions
- What does reshape(-1) mean? → Let NumPy infer that dimension from the total size; reshape(-1) flattens to 1-D.
- Difference between flatten() and ravel()? ⭐ → flatten always returns a copy; ravel returns a view when possible, so changes may affect the original.
- Difference between concatenate and stack? → concatenate joins along an existing axis; stack adds a new axis.
- What is axis 0 vs axis 1? ⭐ → Axis 0 goes down the rows, axis 1 goes across the columns; aggregating along an axis collapses that axis.
- How do you change an array's dtype? → arr.astype(new_dtype), which returns a new array.
- How do you turn a 1-D array into a column vector? → arr.reshape(-1, 1) or arr[:, np.newaxis].
### ✍️ Practice Task
- Reshape np.arange(24) into shape (2, 3, 4) and then back to 1-D.
- Stack three 1-D arrays of length 4 into a 3x4 matrix and transpose it.
