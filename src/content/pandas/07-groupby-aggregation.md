## GroupBy & Aggregation
"Total sales per city", "average salary per department", "top product per month": groupby answers these and is the most asked Pandas topic after loc/iloc.
---
### 🔹 Example Data
```python
sales = pd.DataFrame({
    "city": ["Hyderabad", "Mumbai", "Hyderabad", "Delhi", "Mumbai", "Hyderabad", "Delhi"],
    "product": ["Shoes", "Watch", "Watch", "Shoes", "Shoes", "Bag", "Watch"],
    "qty": [2, 1, 1, 4, 3, 2, 1],
    "amount": [3000, 4000, 4000, 5800, 4500, 2400, 3900],
})
```
---
### 🔹 GroupBy (Split-Apply-Combine) ⭐
> groupby splits rows into groups by one or more keys, applies a function to each group (sum, mean, count...), and combines the results into a new Series or DataFrame.
```python
print(sales.groupby("city")["amount"].sum())
print(sales.groupby("city")["amount"].sum().sort_values(ascending=False).reset_index())
# city
# Delhi        9700
# Hyderabad    9400
# Mumbai       8500
# Name: amount, dtype: int64
#         city  amount
# 0      Delhi    9700
# 1  Hyderabad    9400
# 2     Mumbai    8500
```
---
### 🔹 Multiple Aggregations with agg ⭐
```python
print(sales.groupby("city")["amount"].agg(["sum", "mean", "count"]))
summary = sales.groupby("city").agg(
    total_amount=("amount", "sum"),
    avg_qty=("qty", "mean"),
    orders=("product", "count"),
    products=("product", "nunique"),
)
print(summary)
#             sum         mean  count
# city                               
# Delhi      9700  4850.000000      2
# Hyderabad  9400  3133.333333      3
# Mumbai     8500  4250.000000      2
#            total_amount   avg_qty  orders  products
# city                                               
# Delhi              9700  2.500000       2         2
# Hyderabad          9400  1.666667       3         3
# Mumbai             8500  2.000000       2         2
```
- Named aggregation (new_name=("column", "function")) gives clean column names
---
### 🔹 Group by Multiple Columns
```python
by_two = sales.groupby(["city", "product"])["amount"].sum()
print(by_two)
print(by_two.unstack(fill_value=0))          # products as columns
# city       product
# Delhi      Shoes      5800
#            Watch      3900
# Hyderabad  Bag        2400
#            Shoes      3000
#            Watch      4000
# Mumbai     Shoes      4500
#            Watch      4000
# Name: amount, dtype: int64
# product     Bag  Shoes  Watch
# city                         
# Delhi         0   5800   3900
# Hyderabad  2400   3000   4000
# Mumbai        0   4500   4000
```
- as_index=False (or .reset_index()) keeps group keys as normal columns
---
### 🔹 count vs size vs value_counts
```python
print(sales.groupby("city").size().to_dict())          # rows per group (includes NaN)
print(sales["product"].value_counts().to_dict())
print(sales["product"].value_counts(normalize=True).round(2).to_dict())   # shares
# {'Delhi': 2, 'Hyderabad': 3, 'Mumbai': 2}
# {'Shoes': 3, 'Watch': 3, 'Bag': 1}
# {'Shoes': 0.43, 'Watch': 0.43, 'Bag': 0.14}
```
- count() counts non-null values per column; size() counts rows
---
### 🔹 transform: Add Group Results Back to Rows ⭐
> transform returns a result with the same length as the original, so you can add group-level values (like a group total) to every row.
```python
sales["city_total"] = sales.groupby("city")["amount"].transform("sum")
sales["share_pct"] = (sales["amount"] / sales["city_total"] * 100).round(1)
sales["rank_in_city"] = sales.groupby("city")["amount"].rank(ascending=False, method="dense")
print(sales)
#         city product  qty  amount  city_total  share_pct  rank_in_city
# 0  Hyderabad   Shoes    2    3000        9400       31.9           2.0
# 1     Mumbai   Watch    1    4000        8500       47.1           2.0
# 2  Hyderabad   Watch    1    4000        9400       42.6           1.0
# 3      Delhi   Shoes    4    5800        9700       59.8           1.0
# 4     Mumbai   Shoes    3    4500        8500       52.9           1.0
# 5  Hyderabad     Bag    2    2400        9400       25.5           3.0
# 6      Delhi   Watch    1    3900        9700       40.2           2.0
```
---
### 🔹 filter: Keep Whole Groups
```python
big_cities = sales.groupby("city").filter(lambda g: g["amount"].sum() > 9000)
print(big_cities["city"].unique().tolist())
# ['Hyderabad', 'Delhi']
```
---
### 🔹 Top N per Group ⭐
```python
top1 = sales.sort_values("amount", ascending=False).groupby("city").head(1)
print(top1[["city", "product", "amount"]])
idx = sales.groupby("city")["amount"].idxmax()
print(sales.loc[idx, ["city", "product", "amount"]])
#         city product  amount
# 3      Delhi   Shoes    5800
# 4     Mumbai   Shoes    4500
# 2  Hyderabad   Watch    4000
#         city product  amount
# 3      Delhi   Shoes    5800
# 2  Hyderabad   Watch    4000
# 4     Mumbai   Shoes    4500
```
---
### 🔹 Cumulative & Shifted Values per Group
```python
s = sales[["city", "amount"]].copy()
s["running_total"] = s.groupby("city")["amount"].cumsum()
s["prev_amount"] = s.groupby("city")["amount"].shift(1)
print(s)
#         city  amount  running_total  prev_amount
# 0  Hyderabad    3000           3000          NaN
# 1     Mumbai    4000           4000          NaN
# 2  Hyderabad    4000           7000       3000.0
# 3      Delhi    5800           5800          NaN
# 4     Mumbai    4500           8500       4000.0
# 5  Hyderabad    2400           9400       4000.0
# 6      Delhi    3900           9700       5800.0
```
---
### ⚖️ agg vs transform vs apply vs filter
| Method | Output size | Use for |
| agg | One row per group | Summaries (sum, mean, count) |
| transform | Same as input | Group stats on every row (share of total, z-score in group) |
| filter | Subset of rows | Keep or drop whole groups |
| apply | Flexible | Custom logic per group (slowest) |
---
### 🎯 Interview Questions
- How does groupby work? ⭐ → Split-apply-combine: split rows into groups by keys, apply an aggregation or function to each, combine the results.
- Difference between agg and transform? ⭐ → agg reduces each group to one row; transform returns a same-length result aligned to the original rows.
- Difference between count() and size()? → count() counts non-null values per column; size() counts all rows per group.
- How do you get the top N rows per group? → Sort, then groupby(...).head(N); or groupby(...)[col].nlargest(N); idxmax for top 1.
- How do you aggregate several columns with different functions? → df.groupby("key").agg(new=("col", "sum"), other=("col2", "mean")).
- How do you keep the group keys as columns? → as_index=False or .reset_index().
- How do you calculate each row's share of its group total? → df["amount"] / df.groupby("key")["amount"].transform("sum").
### ✍️ Practice Task
- For an orders table, find each customer's total spend, number of orders and their biggest order.
