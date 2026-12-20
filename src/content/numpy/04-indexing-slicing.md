## Indexing, Slicing, Boolean & Fancy Indexing
Selecting data is the most common NumPy task, and Pandas works the same way. Boolean masks are the key skill for data filtering.
---
### 🔹 Basic Indexing (1-D)
```python
a = np.array([10, 20, 30, 40, 50])
a[0], a[-1]  # → (np.int64(10), np.int64(50))
a[1:4]  # → array([20, 30, 40])
a[::2]  # → array([10, 30, 50])
a[::-1]  # → array([50, 40, 30, 20, 10])
```
---
### 🔹 2-D Indexing ⭐
> In 2-D arrays use arr[row, col]. A colon selects everything along that axis.
```python
m = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])
m[1, 2]  # → np.int64(6)
m[0]  # → array([1, 2, 3])
m[:, 1]  # → array([2, 5, 8])
print(m[:2, 1:])        # first two rows, columns 1 onward
print(m[::-1])          # rows reversed
# [[2 3]
#  [5 6]]
# [[7 8 9]
#  [4 5 6]
#  [1 2 3]]
```
- m[1][2] also works but creates an intermediate array; m[1, 2] is preferred
---
### 🔹 Slices Are Views ⭐
> Basic slicing returns a view: a new array object that shares the same data. Changing the view changes the original. Use .copy() when you need independent data.
```python
a = np.arange(5)
s = a[1:4]
s[0] = 100
print(a)
c = a[1:4].copy()
c[0] = -1
print(a)
# [  0 100   2   3   4]
# [  0 100   2   3   4]
```
---
### 🔹 Boolean Indexing (Masks) ⭐
> A comparison on an array returns a boolean array (mask). Indexing with the mask keeps only the items where it is True. Combine conditions with & (and), | (or), ~ (not), with parentheses.
```python
scores = np.array([45, 82, 67, 91, 38, 74])
scores > 60  # → array([False,  True,  True,  True, False,  True])
scores[scores > 60]  # → array([82, 67, 91, 74])
scores[(scores > 60) & (scores < 90)]  # → array([82, 67, 74])
scores[(scores < 40) | (scores > 90)]  # → array([91, 38])
scores[~(scores > 60)]  # → array([45, 38])
(scores > 60).sum()  # → np.int64(4)
```
- Use & and |, not and/or: Python's and/or can't work element-wise and raise ValueError
---
### 🔹 Assign With a Mask
```python
temps = np.array([22, -999, 25, -999, 30])
temps[temps == -999] = 0           # replace bad readings
print(temps)
data = np.array([3, -1, 5, -7])
print(np.where(data > 0, data, 0))  # keep positives, else 0 (new array)
# [22  0 25  0 30]
# [3 0 5 0]
```
---
### 🔹 Fancy Indexing (Integer Arrays)
> Fancy indexing selects items using a list or array of indexes. Unlike slicing, it always returns a copy.
```python
a = np.array([10, 20, 30, 40, 50])
a[[0, 2, 4]]  # → array([10, 30, 50])
a[[4, 4, 0]]  # → array([50, 50, 10])
m = np.arange(12).reshape(3, 4)
print(m[[0, 2]])             # rows 0 and 2
print(m[[0, 1, 2], [1, 2, 3]])   # pairs: (0,1), (1,2), (2,3)
# [[ 0  1  2  3]
#  [ 8  9 10 11]]
# [ 1  6 11]
```
---
### 🔹 Finding Positions
```python
a = np.array([5, 9, 1, 9, 3])
np.argmax(a), np.argmin(a)  # → (np.int64(1), np.int64(2))
np.where(a == 9)  # → (array([1, 3]),)
np.nonzero(a > 4)  # → (array([0, 1, 3]),)
np.argsort(a)  # → array([2, 4, 0, 1, 3])
```
---
### 🎯 Interview Questions
- How do you select a column from a 2-D array? → arr[:, col_index].
- Is a slice a copy or a view? ⭐ → Basic slicing returns a view sharing memory; boolean and fancy indexing return copies.
- What is boolean indexing? ⭐ → Filtering with a boolean mask of the same shape, e.g. arr[arr > 0].
- Why use & instead of and with arrays? → & works element-wise; and needs a single True/False and raises "truth value of an array is ambiguous".
- What is fancy indexing? → Selecting with an array/list of integer indexes, which returns a copy in the given order.
- What does np.where do? → With one argument it returns indexes where a condition is True; with three (cond, x, y) it picks from x or y element-wise.
### ✍️ Practice Task
- From a 6x6 random integer matrix, select all even numbers greater than 10.
- Replace all negative values in an array with the column mean.
