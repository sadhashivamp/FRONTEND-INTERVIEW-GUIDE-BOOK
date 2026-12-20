## Pandas Introduction: Series & DataFrame
Pandas is the main tool for working with tables of data in Python: loading, cleaning, analysing and exporting. Think of it as Excel with code.
---
### 🔹 Pandas ⭐
> Pandas is an open-source Python library for data analysis and manipulation, built on NumPy. Its two core structures are the Series (a labeled 1-D column) and the DataFrame (a labeled 2-D table of columns that can have different types).
```python
import pandas as pd
import numpy as np
print(pd.__version__[0] >= "2")
# True
```
- The examples on these pages were run with pandas 3, where Copy-on-Write is on by default and text columns use the str dtype
---
### 🔹 Series ⭐
> A Series is a one-dimensional labeled array: values plus an index (labels). It holds one dtype and supports vectorized operations like a NumPy array, plus lookups by label like a dict.
```python
marks = pd.Series([85, 92, 78], index=["Ravi", "Anita", "Kiran"], name="marks")
print(marks)
print(marks["Anita"], marks.iloc[0])
print(marks[marks > 80])
print(marks.mean(), marks.max(), marks.idxmax())
# Ravi     85
# Anita    92
# Kiran    78
# Name: marks, dtype: int64
# 92 85
# Ravi     85
# Anita    92
# Name: marks, dtype: int64
# 85.0 92 Anita
```
```python
from_dict = pd.Series({"Jan": 100, "Feb": 150})
print(from_dict * 2)
# Jan    200
# Feb    300
# dtype: int64
```
---
### 🔹 DataFrame ⭐
> A DataFrame is a two-dimensional labeled table with rows (index) and columns. Each column is a Series, and different columns can have different dtypes.
```python
df = pd.DataFrame({
    "name": ["Ravi", "Anita", "Kiran", "Meena"],
    "dept": ["Eng", "Eng", "Sales", "HR"],
    "salary": [120000, 95000, 70000, 60000],
    "years": [6, 4, 3, 7],
})
print(df)
#     name   dept  salary  years
# 0   Ravi    Eng  120000      6
# 1  Anita    Eng   95000      4
# 2  Kiran  Sales   70000      3
# 3  Meena     HR   60000      7
```
---
### 🔹 Other Ways to Create a DataFrame
```python
rows = [{"city": "Hyderabad", "temp": 31}, {"city": "Delhi", "temp": 38}]
print(pd.DataFrame(rows))
print(pd.DataFrame(np.arange(6).reshape(2, 3), columns=["a", "b", "c"]))
#         city  temp
# 0  Hyderabad    31
# 1      Delhi    38
#    a  b  c
# 0  0  1  2
# 1  3  4  5
```
---
### 🔹 Key Attributes
```python
df.shape  # → (4, 4)
list(df.columns)  # → ['name', 'dept', 'salary', 'years']
df.index  # → RangeIndex(start=0, stop=4, step=1)
df.dtypes.to_dict()  # → {'name': <StringDtype(storage='python', na_value=nan)>, 'dept': <StringDtype(storage='python', na_value=nan)>, 'salary': dtype('int64'), 'years': dtype('int64')}
df.size, len(df)  # → (16, 4)
```
---
### 🔹 Column = Series
```python
print(type(df["salary"]))
print(df["salary"].sum(), df["salary"].mean())
print(df[["name", "salary"]])          # double brackets → DataFrame
# <class 'pandas.Series'>
# 345000 86250.0
#     name  salary
# 0   Ravi  120000
# 1  Anita   95000
# 2  Kiran   70000
# 3  Meena   60000
```
---
### ⚖️ Series vs DataFrame vs NumPy array
| | Series | DataFrame | ndarray |
| Dimensions | 1-D | 2-D | n-D |
| Labels | Index | Index + column names | Positions only |
| Types | One dtype | One dtype per column | One dtype |
| Typical use | One column | A whole table | Numeric computing |
---
### 🎯 Interview Questions
- What is Pandas? ⭐ → A Python library for data manipulation and analysis built on NumPy, providing Series and DataFrame plus tools for loading, cleaning, grouping, merging and reshaping data.
- Difference between a Series and a DataFrame? ⭐ → A Series is a labeled 1-D array (one column); a DataFrame is a labeled 2-D table made of Series that can have different dtypes.
- What is the index in Pandas? → The row labels used for alignment and lookup; defaults to 0..n-1 but can be any labels (dates, IDs).
- Difference between df["col"] and df[["col"]]? → Single brackets return a Series; double brackets return a DataFrame with one column.
- How is Pandas related to NumPy? → Pandas stores columns in NumPy (or Arrow) arrays and adds labels, mixed types per column and data-wrangling functions.
- How do you check the number of rows and columns? → df.shape returns (rows, columns); len(df) gives rows.
### ✍️ Practice Task
- Create a DataFrame of 5 students with name, city and marks, then print its shape, dtypes and average marks.
