## Filtering & Sorting
Answering business questions usually means "rows where..." and "top N by...". Boolean filters, query(), isin and sort_values do most of that work.
---
### 🔹 Example Data
```python
orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105, 106, 107],
    "customer": ["Chinna", "Priya", "Rahul", "Chinna", "Sneha", "Amit", "Priya"],
    "city": ["Hyderabad", "Bengaluru", "Mumbai", "Hyderabad", "Hyderabad", "Delhi", "Bengaluru"],
    "amount": [2500, 4000, 800, 3000, 1500, 1200, 2200],
    "status": ["delivered", "cancelled", "delivered", "pending", "delivered", "delivered", "delivered"],
})
print(orders)
#    order_id customer       city  amount     status
# 0       101   Chinna  Hyderabad    2500  delivered
# 1       102    Priya  Bengaluru    4000  cancelled
# 2       103    Rahul     Mumbai     800  delivered
# 3       104   Chinna  Hyderabad    3000    pending
# 4       105    Sneha  Hyderabad    1500  delivered
# 5       106     Amit      Delhi    1200  delivered
# 6       107    Priya  Bengaluru    2200  delivered
```
---
### 🔹 Boolean Filtering ⭐
> A condition on a column returns a boolean Series; passing it inside df[...] keeps rows where it is True. Combine conditions with & (and), | (or), ~ (not), each wrapped in parentheses.
```python
print(orders[orders["amount"] > 2000])
print(orders[(orders["city"] == "Hyderabad") & (orders["status"] == "delivered")])
print(orders[~(orders["status"] == "delivered")])
#    order_id customer       city  amount     status
# 0       101   Chinna  Hyderabad    2500  delivered
# 1       102    Priya  Bengaluru    4000  cancelled
# 3       104   Chinna  Hyderabad    3000    pending
# 6       107    Priya  Bengaluru    2200  delivered
#    order_id customer       city  amount     status
# 0       101   Chinna  Hyderabad    2500  delivered
# 4       105    Sneha  Hyderabad    1500  delivered
#    order_id customer       city  amount     status
# 1       102    Priya  Bengaluru    4000  cancelled
# 3       104   Chinna  Hyderabad    3000    pending
```
- Using and/or instead of &/| raises "The truth value of a Series is ambiguous"
---
### 🔹 isin, between & String Filters
```python
print(orders[orders["city"].isin(["Mumbai", "Delhi"])]["customer"].tolist())
print(orders[orders["amount"].between(1000, 2500)]["order_id"].tolist())    # inclusive
print(orders[orders["customer"].str.startswith("P")]["order_id"].tolist())
print(orders[orders["city"].str.contains("bad", case=False)]["order_id"].tolist())
# ['Rahul', 'Amit']
# [101, 105, 106, 107]
# [102, 107]
# [101, 104, 105]
```
---
### 🔹 query() for Readable Filters
```python
min_amount = 2000
print(orders.query("amount >= @min_amount and status == 'delivered'"))
#    order_id customer       city  amount     status
# 0       101   Chinna  Hyderabad    2500  delivered
# 6       107    Priya  Bengaluru    2200  delivered
```
- @name refers to a Python variable; use backticks for column names with spaces
---
### 🔹 Sorting ⭐
```python
print(orders.sort_values("amount", ascending=False).head(3))
print(orders.sort_values(["city", "amount"], ascending=[True, False])[["city", "amount"]])
#    order_id customer       city  amount     status
# 1       102    Priya  Bengaluru    4000  cancelled
# 3       104   Chinna  Hyderabad    3000    pending
# 0       101   Chinna  Hyderabad    2500  delivered
#         city  amount
# 1  Bengaluru    4000
# 6  Bengaluru    2200
# 5      Delhi    1200
# 3  Hyderabad    3000
# 0  Hyderabad    2500
# 4  Hyderabad    1500
# 2     Mumbai     800
```
- sort_index() sorts by the index; na_position="first" puts missing values first
---
### 🔹 Top N
```python
print(orders.nlargest(2, "amount")[["customer", "amount"]])
print(orders.nsmallest(2, "amount")[["customer", "amount"]])
#   customer  amount
# 1    Priya    4000
# 3   Chinna    3000
#   customer  amount
# 2    Rahul     800
# 5     Amit    1200
```
---
### 🔹 Duplicates & Unique Rows
```python
orders.duplicated(subset="customer").sum()  # → np.int64(2)
orders.drop_duplicates(subset="customer", keep="first")["customer"].tolist()  # → ['Chinna', 'Priya', 'Rahul', 'Sneha', 'Amit']
```
---
### 🎯 Interview Questions
- How do you filter rows with multiple conditions? ⭐ → df[(cond1) & (cond2)] or | for or, with each condition in parentheses; or df.query("a > 1 and b == 'x'").
- Why do you get "truth value of a Series is ambiguous"? → Using and/or/not with Series; use &, |, ~ instead.
- How do you filter by a list of values? → df[df["col"].isin(values)].
- How do you sort by multiple columns? → df.sort_values(["a", "b"], ascending=[True, False]).
- How do you get the top 5 rows by a column? → df.nlargest(5, "col") or df.sort_values("col", ascending=False).head(5).
- How do you remove duplicate rows? → df.drop_duplicates(subset=[...], keep="first"); df.duplicated() marks them.
### ✍️ Practice Task
- Find all delivered orders above ₹1,000 from Hyderabad or Bengaluru, sorted by amount descending.
