## Reading, Writing & Inspecting Data
Every analysis starts by loading data and getting a feel for it: size, types, missing values and basic statistics.
---
### 🔹 Reading Data ⭐
```py
df = pd.read_csv("sales.csv")                         # most common
df = pd.read_csv("sales.csv", usecols=["date", "amount"], parse_dates=["date"])
df = pd.read_csv("big.csv", nrows=1000)               # first 1000 rows only
df = pd.read_csv("data.txt", sep="\t", encoding="utf-8")
df = pd.read_excel("report.xlsx", sheet_name="Q1")    # needs openpyxl
df = pd.read_json("users.json")
df = pd.read_sql("SELECT * FROM orders", connection)
df = pd.read_parquet("events.parquet")                # fast, compressed, keeps types
```
---
### 🔹 Example Data Used Below
```python
import io
csv_text = """order_id,date,customer,city,product,qty,price
101,2024-06-01,Chinna,Hyderabad,Shoes,2,1500
102,2024-06-03,Priya,Bengaluru,Watch,1,4000
103,2024-06-03,Rahul,Mumbai,Shoes,1,1500
104,2024-06-05,Chinna,Hyderabad,Bag,3,
105,2024-06-07,Sneha,Hyderabad,Watch,1,4000
106,2024-06-08,Amit,Delhi,Shoes,4,1450
"""
df = pd.read_csv(io.StringIO(csv_text), parse_dates=["date"])
print(df)
#    order_id       date customer       city product  qty   price
# 0       101 2024-06-01   Chinna  Hyderabad   Shoes    2  1500.0
# 1       102 2024-06-03    Priya  Bengaluru   Watch    1  4000.0
# 2       103 2024-06-03    Rahul     Mumbai   Shoes    1  1500.0
# 3       104 2024-06-05   Chinna  Hyderabad     Bag    3     NaN
# 4       105 2024-06-07    Sneha  Hyderabad   Watch    1  4000.0
# 5       106 2024-06-08     Amit      Delhi   Shoes    4  1450.0
```
- io.StringIO lets read_csv read text as if it were a file; with real files just pass the path
---
### 🔹 First Look ⭐
```python
print(df.head(3))        # first rows (tail() for last rows, sample() for random)
print(df.shape)
#    order_id       date customer       city product  qty   price
# 0       101 2024-06-01   Chinna  Hyderabad   Shoes    2  1500.0
# 1       102 2024-06-03    Priya  Bengaluru   Watch    1  4000.0
# 2       103 2024-06-03    Rahul     Mumbai   Shoes    1  1500.0
# (6, 7)
```
```python
df.info()
# <class 'pandas.DataFrame'>
# RangeIndex: 6 entries, 0 to 5
# Data columns (total 7 columns):
#  #   Column    Non-Null Count  Dtype         
# ---  ------    --------------  -----         
#  0   order_id  6 non-null      int64         
#  1   date      6 non-null      datetime64[us]
#  2   customer  6 non-null      str           
#  3   city      6 non-null      str           
#  4   product   6 non-null      str           
#  5   qty       6 non-null      int64         
#  6   price     5 non-null      float64       
# dtypes: datetime64[us](1), float64(1), int64(2), str(3)
# memory usage: 468.0 bytes
```
- info() shows columns, non-null counts, dtypes and memory: the fastest way to spot missing values and wrong types
---
### 🔹 describe()
```python
print(df.describe().round(1))           # numeric columns
print(df.describe(include="str"))       # text columns: count, unique, top, freq
#        order_id                 date  qty   price
# count       6.0                    6  6.0     5.0
# mean      103.5  2024-06-04 12:00:00  2.0  2490.0
# min       101.0  2024-06-01 00:00:00  1.0  1450.0
# 25%       102.2  2024-06-03 00:00:00  1.0  1500.0
# 50%       103.5  2024-06-04 00:00:00  1.5  1500.0
# 75%       104.8  2024-06-06 12:00:00  2.8  4000.0
# max       106.0  2024-06-08 00:00:00  4.0  4000.0
# std         1.9                  NaN  1.3  1378.6
#        customer       city product
# count         6          6       6
# unique        5          4       3
# top      Chinna  Hyderabad   Shoes
# freq          2          3       3
```
---
### 🔹 Quick Checks
```python
print(df.isna().sum())                  # missing values per column
print(df["city"].value_counts())
print(df["product"].unique().tolist(), df["product"].nunique())
# order_id    0
# date        0
# customer    0
# city        0
# product     0
# qty         0
# price       1
# dtype: int64
# city
# Hyderabad    3
# Bengaluru    1
# Mumbai       1
# Delhi        1
# Name: count, dtype: int64
# ['Shoes', 'Watch', 'Bag'] 3
```
---
### 🔹 Writing Data
```py
df.to_csv("clean_sales.csv", index=False)       # index=False avoids an extra column
df.to_excel("report.xlsx", sheet_name="June", index=False)
df.to_json("sales.json", orient="records")
df.to_parquet("sales.parquet")
df.to_sql("sales", connection, if_exists="replace", index=False)
```
---
### 🔹 Reading Big Files
- usecols → load only the columns you need
- dtype={"city": "category"} → smaller memory for repeated text
- chunksize=100_000 → process the file in pieces in a loop
- Parquet instead of CSV → faster and keeps types
```py
total = 0
for chunk in pd.read_csv("huge.csv", chunksize=100_000):
    total += chunk["amount"].sum()
```
---
### 🎯 Interview Questions
- How do you read a CSV file? → pd.read_csv(path) with options like sep, usecols, dtype, parse_dates, nrows and encoding.
- What does df.info() show? ⭐ → Index range, column names, non-null counts, dtypes and memory usage.
- What does df.describe() show? → count, mean, std, min, quartiles and max for numeric columns (count, unique, top, freq for text with include).
- How do you find missing values per column? → df.isna().sum().
- Why use index=False in to_csv? → Otherwise the index is written as an extra unnamed column.
- How do you read a file too large for memory? → Use chunksize to iterate, usecols and smaller dtypes, or a format like Parquet (or tools like Polars/Dask).
- Difference between head(), tail() and sample()? → First n rows, last n rows, random n rows.
### ✍️ Practice Task
- Download any public CSV (e.g. Titanic), load it, and report shape, missing values and the top 5 values of one column.
