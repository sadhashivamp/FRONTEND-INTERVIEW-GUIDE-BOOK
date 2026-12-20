## Selecting Data: loc, iloc & Columns
Selecting the right rows and columns is the most used Pandas skill. The key interview question here is loc vs iloc.
---
### 🔹 Example Data
```python
df = pd.DataFrame({
    "name": ["Ravi", "Anita", "Kiran", "Meena", "Arjun"],
    "dept": ["Eng", "Eng", "Sales", "HR", "Sales"],
    "salary": [120000, 95000, 70000, 60000, 65000],
    "years": [6, 4, 3, 7, 2],
}, index=["E1", "E2", "E3", "E4", "E5"])
print(df)
#      name   dept  salary  years
# E1   Ravi    Eng  120000      6
# E2  Anita    Eng   95000      4
# E3  Kiran  Sales   70000      3
# E4  Meena     HR   60000      7
# E5  Arjun  Sales   65000      2
```
---
### 🔹 Selecting Columns
```python
print(df["name"].tolist())
print(df[["name", "salary"]])
print(df.salary.max())          # attribute access works for simple names
# ['Ravi', 'Anita', 'Kiran', 'Meena', 'Arjun']
#      name  salary
# E1   Ravi  120000
# E2  Anita   95000
# E3  Kiran   70000
# E4  Meena   60000
# E5  Arjun   65000
# 120000
```
- Prefer df["col"]: attribute access fails for names with spaces or names that clash with methods (df.count)
---
### 🔹 loc vs iloc ⭐
> loc selects by labels (index labels and column names); the end of a slice is included. iloc selects by integer positions like Python lists; the end of a slice is excluded.
```python
print(df.loc["E2"])                       # one row by label → Series
print(df.loc["E2":"E4", ["name", "salary"]])   # label slice includes E4
print(df.iloc[1])                         # second row by position
print(df.iloc[1:3, 0:2])                  # positions 1, 2 and columns 0, 1
print(df.iloc[-1, 2])                     # last row, third column
# name      Anita
# dept        Eng
# salary    95000
# years         4
# Name: E2, dtype: object
#      name  salary
# E2  Anita   95000
# E3  Kiran   70000
# E4  Meena   60000
# name      Anita
# dept        Eng
# salary    95000
# years         4
# Name: E2, dtype: object
#      name   dept
# E2  Anita    Eng
# E3  Kiran  Sales
# 65000
```
| | loc | iloc |
| Selects by | Labels / names | Integer positions |
| Slice end | Included | Excluded |
| Accepts boolean masks | ✅ | ✅ (as arrays) |
| Example | df.loc["E2", "salary"] | df.iloc[1, 2] |
---
### 🔹 Single Values: at & iat
```python
df.at["E3", "salary"]  # → np.int64(70000)
df.iat[0, 0]  # → 'Ravi'
```
- at / iat are faster for reading or writing one cell
---
### 🔹 Rows by Condition with loc ⭐
```python
print(df.loc[df["salary"] > 80000, ["name", "salary"]])
df.loc[df["dept"] == "Sales", "salary"] = df.loc[df["dept"] == "Sales", "salary"] * 1.1
print(df[["name", "salary"]])
#      name  salary
# E1   Ravi  120000
# E2  Anita   95000
#      name  salary
# E1   Ravi  120000
# E2  Anita   95000
# E3  Kiran   77000
# E4  Meena   60000
# E5  Arjun   71500
```
- Always change data with df.loc[rows, col] = value, in one step
---
### 🔹 Working With the Index
```python
by_name = df.set_index("name")
print(by_name.loc["Kiran", "dept"])
print(by_name.reset_index().head(2))   # index back to a column
print(df.reset_index(drop=True).index.tolist())
# Sales
#     name dept  salary  years
# 0   Ravi  Eng  120000      6
# 1  Anita  Eng   95000      4
# [0, 1, 2, 3, 4]
```
---
### 🔹 Dropping & Renaming Columns
```python
smaller = df.drop(columns=["years"])
renamed = df.rename(columns={"salary": "ctc", "dept": "department"})
print(list(smaller.columns), list(renamed.columns))
# ['name', 'dept', 'salary'] ['name', 'department', 'ctc', 'years']
```
- Most methods return a new DataFrame; assign the result (inplace=True is discouraged)
---
### 🎯 Interview Questions
- Difference between loc and iloc? ⭐ → loc uses labels and includes the slice end; iloc uses integer positions and excludes the end.
- How do you select multiple columns? → df[["col1", "col2"]].
- How do you select rows by a condition and specific columns? → df.loc[df["salary"] > 50000, ["name", "salary"]].
- What are at and iat? → Fast accessors for a single value by label (at) or position (iat).
- What do set_index and reset_index do? → set_index makes a column the row index; reset_index moves the index back into a column (drop=True discards it).
- Should you use inplace=True? → Generally no; it doesn't save memory and blocks method chaining. Assign the returned DataFrame instead.
### ✍️ Practice Task
- Select the names of employees with more than 3 years in Eng using loc in one line.
- Give everyone in HR a 5% raise using loc.
