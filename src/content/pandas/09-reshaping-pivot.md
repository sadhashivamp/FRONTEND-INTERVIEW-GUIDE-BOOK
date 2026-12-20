## Reshaping: Pivot Tables, Melt & Crosstab
Reports need data in different shapes: wide for dashboards and Excel, long (tidy) for analysis and charts. pivot_table and melt switch between them.
---
### 🔹 Example Data
```python
sales = pd.DataFrame({
    "month": ["Jan", "Jan", "Feb", "Feb", "Feb", "Mar"],
    "city": ["Hyderabad", "Mumbai", "Hyderabad", "Mumbai", "Hyderabad", "Mumbai"],
    "product": ["Shoes", "Watch", "Shoes", "Shoes", "Watch", "Watch"],
    "amount": [3000, 4000, 2500, 1500, 4200, 3800],
})
```
---
### 🔹 Long vs Wide Format ⭐
> Long (tidy) format has one row per observation (month, city, amount). Wide format spreads one variable into many columns (one column per city). pivot/pivot_table go long → wide; melt goes wide → long.
---
### 🔹 pivot_table ⭐
> pivot_table summarises data like an Excel pivot: index= becomes rows, columns= becomes columns, values= is aggregated with aggfunc. It handles duplicate combinations by aggregating them.
```python
table = sales.pivot_table(index="month", columns="city", values="amount", aggfunc="sum", fill_value=0)
print(table)
print(sales.pivot_table(index="city", values="amount", aggfunc=["sum", "mean"], margins=True))
# city   Hyderabad  Mumbai
# month                   
# Feb         6700    1500
# Jan         3000    4000
# Mar            0    3800
#              sum         mean
#           amount       amount
# city                         
# Hyderabad   9700  3233.333333
# Mumbai      9300  3100.000000
# All        19000  3166.666667
```
- margins=True adds an "All" total row/column
- Row order follows the sorted index (Feb before Jan); use an ordered Categorical for months to fix it
---
### 🔹 pivot vs pivot_table
```python
monthly = sales.groupby(["month", "city"], as_index=False)["amount"].sum()
print(monthly.pivot(index="month", columns="city", values="amount"))
try:
    sales.pivot(index="month", columns="city", values="amount")   # duplicates: Feb + Hyderabad twice
except ValueError as e:
    print("ValueError:", e)
# city   Hyderabad  Mumbai
# month                   
# Feb       6700.0  1500.0
# Jan       3000.0  4000.0
# Mar          NaN  3800.0
# ValueError: Index contains duplicate entries, cannot reshape
```
| | pivot | pivot_table |
| Aggregates | ❌ | ✅ (aggfunc) |
| Duplicate index/column pairs | Error | Aggregated |
| Totals (margins) | ❌ | ✅ |
---
### 🔹 melt: Wide → Long ⭐
```python
wide = pd.DataFrame({"student": ["Ravi", "Anita"], "math": [90, 85], "science": [80, 95]})
long = wide.melt(id_vars="student", var_name="subject", value_name="marks")
print(long)
#   student  subject  marks
# 0    Ravi     math     90
# 1   Anita     math     85
# 2    Ravi  science     80
# 3   Anita  science     95
```
---
### 🔹 stack & unstack
```python
grouped = sales.groupby(["month", "product"])["amount"].sum()
wide2 = grouped.unstack()            # inner index level → columns
print(wide2)
print(wide2.stack().head(3))         # columns → inner index level
# product   Shoes   Watch
# month                  
# Feb      4000.0  4200.0
# Jan      3000.0  4000.0
# Mar         NaN  3800.0
# month  product
# Feb    Shoes      4000.0
#        Watch      4200.0
# Jan    Shoes      3000.0
# dtype: float64
```
---
### 🔹 crosstab (Frequency Tables)
```python
print(pd.crosstab(sales["city"], sales["product"]))
print(pd.crosstab(sales["city"], sales["product"], normalize="index").round(2))
# product    Shoes  Watch
# city                   
# Hyderabad      2      1
# Mumbai         1      2
# product    Shoes  Watch
# city                   
# Hyderabad   0.67   0.33
# Mumbai      0.33   0.67
```
---
### 🔹 explode: Lists to Rows
```python
df = pd.DataFrame({"user": ["A", "B"], "skills": [["Python", "SQL"], ["Excel"]]})
print(df.explode("skills"))
#   user  skills
# 0    A  Python
# 0    A     SQL
# 1    B   Excel
```
---
### 🎯 Interview Questions
- Difference between pivot and pivot_table? ⭐ → pivot only reshapes and fails on duplicate index/column pairs; pivot_table aggregates duplicates with aggfunc and supports totals.
- What does melt do? ⭐ → Unpivots wide data to long format: id_vars stay, other columns become variable/value pairs.
- What is tidy (long) data? → Each variable is a column, each observation is a row, each value is a cell; best for groupby and plotting.
- Difference between stack and unstack? → stack moves columns into the row index (wider → longer); unstack moves an index level into columns.
- What is crosstab used for? → Frequency (or aggregated) tables of two categorical columns, optionally normalized to percentages.
- What does explode do? → Turns each element of a list-like cell into its own row.
### ✍️ Practice Task
- Build a month × product revenue table with totals, then melt it back to long format.
