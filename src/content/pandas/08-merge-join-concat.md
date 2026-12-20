## Merging, Joining & Concatenating
Data is usually spread over several tables: customers, orders, products. merge works like SQL JOIN; concat stacks tables.
---
### 🔹 Example Data
```python
customers = pd.DataFrame({
    "customer_id": [1, 2, 3, 4],
    "name": ["Chinna", "Priya", "Rahul", "Sneha"],
    "city": ["Hyderabad", "Bengaluru", "Mumbai", "Hyderabad"],
})
orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105],
    "customer_id": [1, 1, 2, 3, 9],          # 9 has no customer record
    "amount": [2500, 1200, 4000, 800, 999],
})
```
---
### 🔹 merge (SQL-style Join) ⭐
> pd.merge combines two DataFrames on matching key columns, like SQL JOIN. how= controls which rows are kept: inner (only matches), left (all left rows), right (all right rows) or outer (everything).
```python
print(pd.merge(orders, customers, on="customer_id", how="inner"))
print(pd.merge(orders, customers, on="customer_id", how="left"))
#    order_id  customer_id  amount    name       city
# 0       101            1    2500  Chinna  Hyderabad
# 1       102            1    1200  Chinna  Hyderabad
# 2       103            2    4000   Priya  Bengaluru
# 3       104            3     800   Rahul     Mumbai
#    order_id  customer_id  amount    name       city
# 0       101            1    2500  Chinna  Hyderabad
# 1       102            1    1200  Chinna  Hyderabad
# 2       103            2    4000   Priya  Bengaluru
# 3       104            3     800   Rahul     Mumbai
# 4       105            9     999     NaN        NaN
```
```python
print(pd.merge(customers, orders, on="customer_id", how="outer", indicator=True))
#    customer_id    name       city  order_id  amount      _merge
# 0            1  Chinna  Hyderabad     101.0  2500.0        both
# 1            1  Chinna  Hyderabad     102.0  1200.0        both
# 2            2   Priya  Bengaluru     103.0  4000.0        both
# 3            3   Rahul     Mumbai     104.0   800.0        both
# 4            4   Sneha  Hyderabad       NaN     NaN   left_only
# 5            9     NaN        NaN     105.0   999.0  right_only
```
- indicator=True adds _merge showing left_only, right_only or both: great for finding missing matches
---
### 🔹 Join Types
| how | Keeps | SQL equivalent |
| inner | Rows with a match in both | INNER JOIN |
| left | All left rows + matches | LEFT JOIN |
| right | All right rows + matches | RIGHT JOIN |
| outer | All rows from both | FULL OUTER JOIN |
| cross | Every combination | CROSS JOIN |
---
### 🔹 Different Key Names & Overlapping Columns
```python
products = pd.DataFrame({"pid": [1, 2], "name": ["Shoes", "Watch"]})
items = pd.DataFrame({"product_id": [1, 2, 1], "name": ["order A", "order B", "order C"]})
print(pd.merge(items, products, left_on="product_id", right_on="pid", suffixes=("_order", "_product")))
#    product_id name_order  pid name_product
# 0           1    order A    1        Shoes
# 1           2    order B    2        Watch
# 2           1    order C    1        Shoes
```
---
### 🔹 Anti-Join: Rows With No Match ⭐
```python
no_orders = customers[~customers["customer_id"].isin(orders["customer_id"])]
print(no_orders)
m = pd.merge(orders, customers, on="customer_id", how="left", indicator=True)
print(m[m["_merge"] == "left_only"][["order_id", "customer_id"]])
#    customer_id   name       city
# 3            4  Sneha  Hyderabad
#    order_id  customer_id
# 4       105            9
```
---
### 🔹 validate: Catch Duplicate Keys
```python
try:
    pd.merge(orders, customers, on="customer_id", validate="one_to_one")
except pd.errors.MergeError as e:
    print("MergeError:", str(e)[:60])
print(len(pd.merge(orders, customers, on="customer_id", validate="many_to_one")))
# MergeError: Merge keys are not unique in left dataset; not a one-to-one 
# 4
```
- Duplicate keys multiply rows; validate= protects you from silently exploding data
---
### 🔹 concat: Stack Tables ⭐
```python
jan = pd.DataFrame({"order_id": [1, 2], "amount": [100, 200]})
feb = pd.DataFrame({"order_id": [3], "amount": [300]})
print(pd.concat([jan, feb], ignore_index=True))       # rows stacked
extra = pd.DataFrame({"status": ["ok", "late"]})
print(pd.concat([jan, extra], axis=1))                # columns side by side
#    order_id  amount
# 0         1     100
# 1         2     200
# 2         3     300
#    order_id  amount status
# 0         1     100     ok
# 1         2     200   late
```
- pd.concat(..., keys=["jan", "feb"]) labels where each row came from
---
### 🔹 join (by Index)
```python
left = pd.DataFrame({"salary": [100, 200]}, index=["E1", "E2"])
right = pd.DataFrame({"dept": ["Eng", "HR"]}, index=["E2", "E1"])
print(left.join(right))
#     salary dept
# E1     100   HR
# E2     200  Eng
```
---
### ⚖️ merge vs join vs concat
| | merge | join | concat |
| Combines | On column keys | On the index | By stacking |
| Like | SQL JOIN | SQL JOIN on index | SQL UNION ALL / side by side |
| Typical use | orders + customers | aligned tables by id index | monthly files into one |
---
### 🎯 Interview Questions
- Difference between merge, join and concat? ⭐ → merge joins on columns (SQL-style); join joins on the index; concat stacks DataFrames vertically or horizontally.
- What are the types of merge? ⭐ → inner, left, right, outer and cross, matching SQL joins.
- How do you find rows in one table missing from another? → An anti-join: ~df1["key"].isin(df2["key"]), or merge with indicator=True and keep left_only.
- Why might a merge produce more rows than expected? → Duplicate keys on both sides create a many-to-many join; check with validate= or drop_duplicates first.
- How do you merge on columns with different names? → left_on="a", right_on="b".
- What does ignore_index=True do in concat? → Builds a fresh 0..n-1 index instead of keeping the original indexes.
### ✍️ Practice Task
- Merge orders, customers and products into one table and find total revenue per city.
