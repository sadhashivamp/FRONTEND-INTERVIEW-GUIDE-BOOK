## Adding & Transforming Columns
Creating new columns from existing ones is how raw data becomes features for analysis and ML. Prefer vectorized operations; use apply only when you must.
---
### 🔹 Example Data
```python
emp = pd.DataFrame({
    "name": ["Ravi Kumar", "Anita Rao", "Kiran Das", "Meena Iyer"],
    "dept": ["Eng", "Eng", "Sales", "HR"],
    "salary": [120000, 95000, 70000, 60000],
    "joined": pd.to_datetime(["2019-03-10", "2020-07-01", "2021-01-15", "2018-09-30"]),
})
```
---
### 🔹 Vectorized Columns ⭐
```python
emp["bonus"] = emp["salary"] * 0.10
emp["total"] = emp["salary"] + emp["bonus"]
emp["is_senior"] = emp["salary"] > 90000
print(emp[["name", "salary", "bonus", "total", "is_senior"]])
#          name  salary    bonus     total  is_senior
# 0  Ravi Kumar  120000  12000.0  132000.0       True
# 1   Anita Rao   95000   9500.0  104500.0       True
# 2   Kiran Das   70000   7000.0   77000.0      False
# 3  Meena Iyer   60000   6000.0   66000.0      False
```
---
### 🔹 Conditional Columns: np.where & np.select ⭐
```python
emp["band"] = np.where(emp["salary"] >= 90000, "High", "Normal")
emp["level"] = np.select(
    [emp["salary"] >= 100000, emp["salary"] >= 70000],
    ["L3", "L2"],
    default="L1",
)
print(emp[["name", "band", "level"]])
#          name    band level
# 0  Ravi Kumar    High    L3
# 1   Anita Rao    High    L2
# 2   Kiran Das  Normal    L2
# 3  Meena Iyer  Normal    L1
```
---
### 🔹 map() and replace()
```python
dept_names = {"Eng": "Engineering", "HR": "Human Resources"}
print(emp["dept"].map(dept_names).tolist())             # unmapped → NaN
print(emp["dept"].replace(dept_names).tolist())         # unmapped stay
# ['Engineering', 'Engineering', nan, 'Human Resources']
# ['Engineering', 'Engineering', 'Sales', 'Human Resources']
```
---
### 🔹 apply() ⭐
> apply runs a Python function on each value of a Series, or on each row/column of a DataFrame (axis=1 for rows). It is flexible but slow because it loops in Python, so use it only when no vectorized option exists.
```python
def tax(salary):
    return 0 if salary < 70000 else round(salary * 0.2)

emp["tax"] = emp["salary"].apply(tax)
emp["label"] = emp.apply(lambda row: f"{row['name'].split()[0]} ({row['dept']})", axis=1)
print(emp[["name", "tax", "label"]])
#          name    tax          label
# 0  Ravi Kumar  24000     Ravi (Eng)
# 1   Anita Rao  19000    Anita (Eng)
# 2   Kiran Das  14000  Kiran (Sales)
# 3  Meena Iyer      0     Meena (HR)
```
| Method | Works on | Use for |
| Vectorized ops | Whole columns | Math, comparisons (fastest) |
| map | Series values | Dict lookups / one-to-one mapping |
| apply | Series values or DataFrame rows | Custom logic you can't vectorize |
| np.where / np.select | Whole columns | if / elif / else rules |
---
### 🔹 String Accessor .str
```python
emp["first"] = emp["name"].str.split().str[0]
emp["initials"] = emp["name"].str.split().apply(lambda parts: "".join(p[0] for p in parts))
emp["email"] = emp["first"].str.lower() + "@pps.com"
print(emp[["first", "initials", "email"]])
#    first initials          email
# 0   Ravi       RK   ravi@pps.com
# 1  Anita       AR  anita@pps.com
# 2  Kiran       KD  kiran@pps.com
# 3  Meena       MI  meena@pps.com
```
---
### 🔹 Date Accessor .dt
```python
emp["join_year"] = emp["joined"].dt.year
emp["join_month"] = emp["joined"].dt.month_name()
emp["tenure_years"] = ((pd.Timestamp("2026-12-20") - emp["joined"]).dt.days / 365.25).round(1)
print(emp[["name", "join_year", "join_month", "tenure_years"]])
#          name  join_year join_month  tenure_years
# 0  Ravi Kumar       2019      March           7.8
# 1   Anita Rao       2020       July           6.5
# 2   Kiran Das       2021    January           5.9
# 3  Meena Iyer       2018  September           8.2
```
---
### 🔹 Binning: cut & qcut
```python
ages = pd.Series([18, 25, 34, 47, 52, 66])
print(pd.cut(ages, bins=[0, 30, 50, 100], labels=["Young", "Middle", "Senior"]).tolist())
print(pd.qcut(ages, q=3, labels=["Low", "Mid", "High"]).tolist())   # equal-sized groups
# ['Young', 'Young', 'Middle', 'Middle', 'Senior', 'Senior']
# ['Low', 'Low', 'Mid', 'Mid', 'High', 'High']
```
---
### 🔹 assign() and Method Chaining
```python
result = (
    emp[["name", "salary"]]
    .assign(monthly=lambda d: (d["salary"] / 12).round())
    .sort_values("monthly", ascending=False)
    .head(2)
)
print(result)
#          name  salary  monthly
# 0  Ravi Kumar  120000  10000.0
# 1   Anita Rao   95000   7917.0
```
---
### 🔹 One-Hot Encoding with get_dummies
```python
print(pd.get_dummies(emp["dept"], prefix="dept", dtype=int))
#    dept_Eng  dept_HR  dept_Sales
# 0         1        0           0
# 1         1        0           0
# 2         0        0           1
# 3         0        1           0
```
---
### 🎯 Interview Questions
- Difference between map, apply and applymap? ⭐ → map transforms each value of a Series (dict or function); apply runs a function on Series values or DataFrame rows/columns; applymap (now DataFrame.map) works element-wise on a whole DataFrame.
- Why avoid apply when possible? → It loops in Python; vectorized operations and np.where run in C and are often 10–100x faster.
- How do you create a column based on conditions? → np.where for two outcomes, np.select for several, or df.loc[mask, "col"] = value.
- What are .str and .dt? → Accessors for vectorized string methods and datetime properties on Series.
- Difference between cut and qcut? → cut uses fixed bin edges you choose; qcut makes bins with (roughly) equal numbers of rows using quantiles.
- What does get_dummies do? → One-hot encodes categorical columns into 0/1 indicator columns.
### ✍️ Practice Task
- Add columns for age group (cut), email domain (.str) and signup weekday (.dt) to a user table.
