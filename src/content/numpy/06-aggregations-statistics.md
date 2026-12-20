## Aggregations, Axis & Statistics
Summaries like sum, mean, min, max and standard deviation, along the whole array or per row or column. This is daily work in data analysis.
---
### 🔹 Aggregation Functions ⭐
```python
a = np.array([4, 8, 15, 16, 23, 42])
a.sum(), a.mean(), a.min(), a.max()  # → (np.int64(108), np.float64(18.0), np.int64(4), np.int64(42))
np.median(a)  # → np.float64(15.5)
a.std().round(2), a.var().round(2)  # → (np.float64(12.32), np.float64(151.67))
np.percentile(a, 50), np.percentile(a, 90)  # → (np.float64(15.5), np.float64(32.5))
a.cumsum()  # → array([  4,  12,  27,  43,  66, 108])
a.prod()  # → np.int64(7418880)
```
---
### 🔹 Aggregating Along an Axis ⭐
> axis=0 collapses the rows and gives one value per column; axis=1 collapses the columns and gives one value per row. With no axis, the whole array is aggregated.
```python
sales = np.array([[10, 20, 30],      # store 1: Jan, Feb, Mar
                  [ 5, 15, 25]])     # store 2
sales.sum()  # → np.int64(105)
sales.sum(axis=0)  # → array([15, 35, 55])
sales.sum(axis=1)  # → array([60, 45])
sales.mean(axis=1)  # → array([20., 15.])
sales.max(axis=0)  # → array([10, 20, 30])
sales.argmax(axis=1)  # → array([2, 2])
sales.sum(axis=1, keepdims=True).shape  # → (2, 1)
```
- keepdims=True keeps the collapsed axis as size 1, handy for broadcasting back (e.g. row percentages)
---
### 🔹 Row Percentages Example
```python
share = sales / sales.sum(axis=1, keepdims=True) * 100
print(share.round(1))
# [[16.7 33.3 50. ]
#  [11.1 33.3 55.6]]
```
---
### 🔹 Handling NaN (Missing Values)
```python
data = np.array([1.0, np.nan, 3.0])
data.mean()  # → np.float64(nan)
np.nanmean(data)  # → np.float64(2.0)
np.isnan(data)  # → array([False,  True, False])
np.nan == np.nan  # → False
np.nan_to_num(data)  # → array([1., 0., 3.])
```
- NaN is not equal to itself; always test with np.isnan
- nansum, nanmean, nanmax... ignore NaN
---
### 🔹 Sorting & Unique Values
```python
a = np.array([3, 1, 2, 3, 1, 3])
np.sort(a)  # → array([1, 1, 2, 3, 3, 3])
np.sort(a)[::-1]  # → array([3, 3, 3, 2, 1, 1])
np.unique(a)  # → array([1, 2, 3])
np.unique(a, return_counts=True)  # → (array([1, 2, 3]), array([2, 1, 3]))
m = np.array([[3, 1], [2, 4]])
np.sort(m, axis=1).tolist()  # → [[1, 3], [2, 4]]
```
- a.sort() sorts in place; np.sort(a) returns a sorted copy
---
### 🔹 Correlation & Histograms
```python
hours = np.array([1, 2, 3, 4, 5])
marks = np.array([40, 50, 65, 70, 85])
print(np.corrcoef(hours, marks)[0, 1].round(3))
counts, edges = np.histogram([1, 2, 2, 3, 3, 3, 4], bins=3)
print(counts, edges.round(2))
# 0.992
# [1 2 4] [1. 2. 3. 4.]
```
---
### 🎯 Interview Questions
- What does axis=0 mean in sum()? ⭐ → Sum down the rows, giving one result per column; axis=1 sums across columns, one result per row.
- Difference between np.mean and np.median? → mean is the average (sensitive to outliers); median is the middle value (robust to outliers).
- How do you handle NaN in aggregations? → Use nan-aware functions (np.nanmean, np.nansum) or remove/replace NaNs first; check with np.isnan.
- Why is np.nan == np.nan False? → By the IEEE floating-point standard, NaN is not equal to anything, including itself.
- What does keepdims do? → Keeps reduced axes as size 1 so the result broadcasts back against the original array.
- How do you count unique values? → np.unique(arr, return_counts=True).
- What is the difference between std and var? → var is the average squared deviation from the mean; std is its square root, in the same units as the data.
### ✍️ Practice Task
- For a 4x3 marks matrix (students × subjects), find each student's average and each subject's top scorer.
- Compute the mean of an array with NaNs in two ways and compare.
