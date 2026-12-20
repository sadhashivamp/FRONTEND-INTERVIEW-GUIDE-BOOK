## Pandas Practice Problems
Typical Pandas tasks from data analyst interviews and take-home tests. Each one uses the small DataFrames below; try it before revealing the answer.
---
### 🔹 Data Used in These Problems
```python
emp = pd.DataFrame({
    "name": ["Ravi", "Anita", "Kiran", "Meena", "Arjun", "Sita", "Divya"],
    "dept": ["Eng", "Eng", "Eng", "Sales", "Sales", "HR", "Eng"],
    "salary": [120000, 95000, 95000, 70000, 65000, 60000, 80000],
    "city": ["Hyderabad", "Hyderabad", "Pune", "Mumbai", "Mumbai", "Hyderabad", None],
})
orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105, 106, 107, 108],
    "customer": ["Chinna", "Chinna", "Priya", "Rahul", "Chinna", "Sneha", "Priya", "Rahul"],
    "amount": [2500, 1200, 4000, 800, 3000, 1500, 2200, 800],
    "date": pd.to_datetime(["2024-06-01", "2024-06-15", "2024-06-20", "2024-07-02",
                            "2024-07-10", "2024-07-11", "2024-08-05", "2024-08-05"]),
})
print(emp.shape, orders.shape)
# (7, 4) (8, 4)
```
---
### ❓ 1. Average Salary per Department ⭐
```python
avg_salary(emp)  # → {'Eng': 97500.0, 'HR': 60000.0, 'Sales': 67500.0}
```
```python
def avg_salary(df):
    return df.groupby("dept")["salary"].mean().to_dict()
```
> groupby the key, pick the column, aggregate.
---
### ❓ 2. Second Highest Salary ⭐
```python
second_highest(emp)  # → 95000
```
```python
def second_highest(df):
    unique = df["salary"].drop_duplicates().sort_values(ascending=False)
    return int(unique.iloc[1])
```
> Drop duplicate salaries first, then take the second value of the descending order. Without drop_duplicates, ties (95000 twice) would still work here, but a tie for the top salary would return the top salary again.
---
### ❓ 3. Highest-Paid Employee in Each Department ⭐
```python
top_per_dept(emp)  # → {'Eng': 'Ravi', 'HR': 'Sita', 'Sales': 'Meena'}
```
```python
def top_per_dept(df):
    idx = df.groupby("dept")["salary"].idxmax()
    return df.loc[idx].set_index("dept")["name"].to_dict()
```
> idxmax returns the row label of the max per group; loc fetches those rows.
---
### ❓ 4. Employees Earning Above Their Department Average
```python
above_dept_avg(emp)  # → ['Ravi', 'Meena']
```
```python
def above_dept_avg(df):
    dept_avg = df.groupby("dept")["salary"].transform("mean")
    return df.loc[df["salary"] > dept_avg, "name"].tolist()
```
> transform puts each row's department average next to it, so a simple comparison works.
---
### ❓ 5. Count Missing Values and Fill Them
```python
fill_city(emp)["city"].tolist()  # → ['Hyderabad', 'Hyderabad', 'Pune', 'Mumbai', 'Mumbai', 'Hyderabad', 'Hyderabad']
int(emp["city"].isna().sum())  # → 1
```
```python
def fill_city(df):
    out = df.copy()
    out["city"] = out["city"].fillna(out["city"].mode()[0])   # most common city
    return out
```
> For a category column, filling with the mode is a common choice; mode() returns a Series, so take [0].
---
### ❓ 6. Total Spend per Customer, Sorted ⭐
```python
spend(orders)  # → {'Chinna': 6700, 'Priya': 6200, 'Rahul': 1600, 'Sneha': 1500}
```
```python
def spend(df):
    return df.groupby("customer")["amount"].sum().sort_values(ascending=False).to_dict()
```
---
### ❓ 7. Monthly Revenue
```python
monthly_revenue(orders)  # → {'2024-06': 7700, '2024-07': 5300, '2024-08': 3000}
```
```python
def monthly_revenue(df):
    by_month = df.groupby(df["date"].dt.to_period("M"))["amount"].sum()
    return {str(k): int(v) for k, v in by_month.items()}
```
> to_period("M") turns dates into months; resample("ME") on a date index works too.
---
### ❓ 8. Customers With More Than One Order
```python
repeat_customers(orders)  # → ['Chinna', 'Priya', 'Rahul']
```
```python
def repeat_customers(df):
    counts = df["customer"].value_counts()
    return sorted(counts[counts > 1].index.tolist())
```
---
### ❓ 9. Find Duplicate Rows
```python
dup_rows(orders)  # → [104, 108]
```
```python
def dup_rows(df):
    # same customer and amount appearing more than once
    mask = df.duplicated(subset=["customer", "amount"], keep=False)
    return df.loc[mask, "order_id"].tolist()
```
> keep=False marks every occurrence, not just the repeats.
---
### ❓ 10. Each Order's Share of Customer Total
```python
share(orders)[:3]  # → [37.3, 17.9, 64.5]
```
```python
def share(df):
    total = df.groupby("customer")["amount"].transform("sum")
    return (df["amount"] / total * 100).round(1).tolist()
```
---
### ❓ 11. Running Total of Revenue by Date
```python
running_total(orders)[-1]  # → 16000
running_total(orders)[:3]  # → [2500, 3700, 7700]
```
```python
def running_total(df):
    return df.sort_values("date")["amount"].cumsum().tolist()
```
---
### ❓ 12. Pivot: Department × City Headcount
```python
headcount(emp).loc["Eng"].to_dict()  # → {'Hyderabad': 2, 'Mumbai': 0, 'Pune': 1}
```
```python
def headcount(df):
    return pd.crosstab(df["dept"], df["city"])
```
> crosstab counts combinations; rows with a missing city are left out.
---
### ✍️ Practice Task
- Solve each problem with a different method (for example, sort + groupby head instead of idxmax).
