## NumPy Practice Problems
Common NumPy tasks from interviews and data-science take-home tests. Solve each one without a Python loop.
---
### ❓ 1. Replace Odd Numbers With -1
```python
replace_odd(np.arange(10)).tolist()  # → [0, -1, 2, -1, 4, -1, 6, -1, 8, -1]
```
```python
def replace_odd(arr):
    out = arr.copy()               # don't change the input
    out[out % 2 == 1] = -1
    return out
```
> A boolean mask selects odd items; assigning to it changes only those. np.where(arr % 2, -1, arr) works too.
---
### ❓ 2. Normalize to 0–1 (Min-Max Scaling) ⭐
```python
min_max(np.array([10, 20, 30, 50])).tolist()  # → [0.0, 0.25, 0.5, 1.0]
```
```python
def min_max(arr):
    arr = arr.astype(float)
    return (arr - arr.min()) / (arr.max() - arr.min())
```
> Subtract the minimum and divide by the range, all vectorized.
---
### ❓ 3. Standardize Columns (Z-score) ⭐
```python
z = standardize(np.array([[1, 10], [2, 20], [3, 30]]))
z.mean(axis=0).round(6).tolist()  # → [0.0, 0.0]
z.std(axis=0).round(6).tolist()  # → [1.0, 1.0]
```
```python
def standardize(m):
    m = m.astype(float)
    return (m - m.mean(axis=0)) / m.std(axis=0)
```
> Column means and stds have shape (n_cols,), so broadcasting applies them to every row.
---
### ❓ 4. Top 3 Values and Their Positions
```python
top3(np.array([5, 1, 9, 7, 3, 8])).tolist()  # → [9, 8, 7]
top3_idx(np.array([5, 1, 9, 7, 3, 8])).tolist()  # → [2, 5, 3]
```
```python
def top3_idx(arr):
    return np.argsort(arr)[::-1][:3]

def top3(arr):
    return arr[top3_idx(arr)]
```
> argsort gives positions in ascending order; reverse and take the first three. np.argpartition is faster for very large arrays.
---
### ❓ 5. Count Values in a Range
```python
count_between(np.array([3, 15, 22, 8, 40, 19]), 10, 25)  # → 3
```
```python
def count_between(arr, low, high):
    return int(((arr >= low) & (arr <= high)).sum())
```
> True counts as 1, so summing a boolean mask counts matches.
---
### ❓ 6. Most Frequent Value
```python
most_frequent(np.array([2, 7, 2, 9, 7, 2]))  # → 2
```
```python
def most_frequent(arr):
    values, counts = np.unique(arr, return_counts=True)
    return int(values[counts.argmax()])
```
> np.unique returns sorted unique values with their counts; pick the value with the largest count. For small non-negative ints, np.bincount(arr).argmax() also works.
---
### ❓ 7. Row with the Highest Sum
```python
best_row(np.array([[1, 2, 3], [9, 0, 1], [4, 4, 4]]))  # → 2
```
```python
def best_row(m):
    return int(m.sum(axis=1).argmax())
```
> Sum each row (axis=1), then take the index of the maximum.
---
### ❓ 8. Fill Missing Values With the Column Mean ⭐
```python
fill_nan(np.array([[1.0, np.nan], [3.0, 4.0], [np.nan, 8.0]])).tolist()  # → [[1.0, 6.0], [3.0, 4.0], [2.0, 8.0]]
```
```python
def fill_nan(m):
    out = m.copy()
    col_means = np.nanmean(out, axis=0)
    rows, cols = np.where(np.isnan(out))
    out[rows, cols] = col_means[cols]
    return out
```
> nanmean ignores NaN; np.where finds NaN positions and fancy indexing fills each with its column's mean.
---
### ❓ 9. Euclidean Distance Between Points
```python
round(float(distance(np.array([0, 0]), np.array([3, 4]))), 2)  # → 5.0
pairwise(np.array([[0, 0], [3, 4], [6, 8]])).round(1).tolist()  # → [[0.0, 5.0, 10.0], [5.0, 0.0, 5.0], [10.0, 5.0, 0.0]]
```
```python
def distance(a, b):
    return np.sqrt(((a - b) ** 2).sum())        # or np.linalg.norm(a - b)

def pairwise(points):
    diff = points[:, np.newaxis, :] - points[np.newaxis, :, :]   # (n, n, 2)
    return np.sqrt((diff ** 2).sum(axis=-1))
```
> Broadcasting a (n, 1, 2) array against (1, n, 2) gives every pair's difference at once, the core of k-nearest-neighbours.
---
### ❓ 10. One-Hot Encode Labels
```python
one_hot(np.array([0, 2, 1]), 3).tolist()  # → [[1.0, 0.0, 0.0], [0.0, 0.0, 1.0], [0.0, 1.0, 0.0]]
```
```python
def one_hot(labels, n_classes):
    return np.eye(n_classes)[labels]
```
> Row i of the identity matrix is the one-hot vector for class i, so fancy indexing picks the right rows.
---
### ❓ 11. Moving Average
```python
moving_avg(np.array([1, 2, 3, 4, 5, 6]), 3).tolist()  # → [2.0, 3.0, 4.0, 5.0]
```
```python
def moving_avg(arr, window):
    c = np.cumsum(np.insert(arr.astype(float), 0, 0))
    return (c[window:] - c[:-window]) / window

# Alternative: np.convolve(arr, np.ones(window) / window, mode="valid")
```
> With a cumulative sum, each window sum is one subtraction, O(n) overall.
---
### ❓ 12. Checkerboard Matrix
```python
checkerboard(4).tolist()  # → [[0, 1, 0, 1], [1, 0, 1, 0], [0, 1, 0, 1], [1, 0, 1, 0]]
```
```python
def checkerboard(n):
    board = np.zeros((n, n), dtype=int)
    board[::2, 1::2] = 1
    board[1::2, ::2] = 1
    return board

# Or: (np.indices((n, n)).sum(axis=0) % 2)
```
> Step slicing fills every other cell in alternating rows.
---
### ✍️ Practice Task
- Solve each problem again with a different NumPy function than the one shown.
