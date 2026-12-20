## Missing Data & Data Cleaning
Real data is messy: blanks, duplicates, wrong types, extra spaces and inconsistent spelling. Cleaning is often 70% of a data project and a favourite interview topic.
---
### 🔹 Example Messy Data
```python
raw = pd.DataFrame({
    "name": [" Ravi", "anita ", "Kiran", "Kiran", None],
    "age": [28, np.nan, 31, 31, 25],
    "city": ["Hyderabad", "hyderabad", "Mumbai", "Mumbai", "Delhi"],
    "salary": ["50,000", "62000", None, None, "45000"],
})
print(raw)
#      name   age       city  salary
# 0    Ravi  28.0  Hyderabad  50,000
# 1  anita    NaN  hyderabad   62000
# 2   Kiran  31.0     Mumbai     NaN
# 3   Kiran  31.0     Mumbai     NaN
# 4     NaN  25.0      Delhi   45000
```
---
### 🔹 Missing Values: NaN, None, NA ⭐
> Pandas marks missing data as NaN (float), None or pd.NA / NaT for dates. isna() finds them; dropna() removes them; fillna() replaces them. Aggregations like mean() skip missing values by default.
```python
print(raw.isna().sum())
print(raw.isna().any(axis=1).sum(), "rows have at least one missing value")
print(raw["age"].mean())             # NaN skipped
# name      1
# age       1
# city      0
# salary    2
# dtype: int64
# 4 rows have at least one missing value
# 28.75
```
---
### 🔹 dropna()
```python
print(raw.dropna().shape)                         # drop rows with any NaN
print(raw.dropna(subset=["name"]).shape)          # only if name is missing
print(raw.dropna(thresh=3).shape)                 # keep rows with at least 3 values
print(raw.dropna(axis=1).columns.tolist())        # drop columns with NaN
# (1, 4)
# (4, 4)
# (5, 4)
# ['city']
```
---
### 🔹 fillna() ⭐
```python
filled = raw.copy()
filled["age"] = filled["age"].fillna(filled["age"].median())
filled["name"] = filled["name"].fillna("Unknown")
print(filled[["name", "age"]])
s = pd.Series([1, None, None, 4])
print(s.ffill().tolist(), s.bfill().tolist(), s.interpolate().tolist())
#       name   age
# 0     Ravi  28.0
# 1   anita   29.5
# 2    Kiran  31.0
# 3    Kiran  31.0
# 4  Unknown  25.0
# [1.0, 1.0, 1.0, 4.0] [1.0, 4.0, 4.0, 4.0] [1.0, 2.0, 3.0, 4.0]
```
- Choose by meaning: mean/median for numbers, mode or "Unknown" for categories, ffill for time series, or drop if few rows are affected
---
### 🔹 Cleaning Text Columns
```python
clean = raw.copy()
clean["name"] = clean["name"].str.strip().str.title()
clean["city"] = clean["city"].str.strip().str.title()
print(clean[["name", "city"]])
#     name       city
# 0   Ravi  Hyderabad
# 1  Anita  Hyderabad
# 2  Kiran     Mumbai
# 3  Kiran     Mumbai
# 4    NaN      Delhi
```
---
### 🔹 Fixing Types ⭐
```python
clean["salary"] = pd.to_numeric(clean["salary"].str.replace(",", ""), errors="coerce")
clean["age"] = clean["age"].astype("Int64")     # nullable integer keeps NA
print(clean.dtypes)
print(pd.to_numeric(pd.Series(["10", "abc"]), errors="coerce").tolist())
# name          str
# age         Int64
# city          str
# salary    float64
# dtype: object
# [10.0, nan]
```
- errors="coerce" turns bad values into NaN instead of raising an error
---
### 🔹 Duplicates, Replace & Rename
```python
clean = clean.drop_duplicates()
clean = clean.replace({"city": {"Delhi": "New Delhi"}})
clean = clean.rename(columns=str.upper)
print(clean.reset_index(drop=True))
#     NAME   AGE       CITY   SALARY
# 0   Ravi    28  Hyderabad  50000.0
# 1  Anita  <NA>  Hyderabad  62000.0
# 2  Kiran    31     Mumbai      NaN
# 3    NaN    25  New Delhi  45000.0
```
---
### 🔹 Outliers (IQR Method)
```python
values = pd.Series([50, 52, 49, 51, 48, 300])
q1, q3 = values.quantile([0.25, 0.75])
iqr = q3 - q1
mask = values.between(q1 - 1.5 * iqr, q3 + 1.5 * iqr)
print(values[~mask].tolist())     # outliers
print(values.clip(upper=q3 + 1.5 * iqr).tolist())   # cap them instead of dropping
# [300]
# [50.0, 52.0, 49.0, 51.0, 48.0, 55.5]
```
---
### 🔹 Data Cleaning Checklist
1. Check shape, info(), isna().sum(), duplicated().sum()
2. Fix column names (strip, lowercase, snake_case)
3. Fix types (numbers, dates, categories)
4. Handle missing values (drop or fill with a reason)
5. Standardise text (strip, case, spelling)
6. Remove duplicates
7. Check outliers and impossible values (age < 0)
8. Re-check the summary and save the clean data
---
### 🎯 Interview Questions
- How do you handle missing values? ⭐ → Find them with isna().sum(), then drop (dropna) when few or meaningless, or fill (fillna with mean/median/mode, ffill, interpolation) based on the column's meaning.
- Difference between NaN and None in Pandas? → None is Python's null object; Pandas converts it to NaN in numeric columns. Both are detected by isna().
- What does errors="coerce" do in pd.to_numeric / to_datetime? → Converts invalid values to NaN/NaT instead of raising an error.
- How do you remove duplicates? → df.drop_duplicates(subset=..., keep="first").
- How do you clean extra spaces and inconsistent case in text? → The .str accessor: .str.strip(), .str.lower() / .str.title(), .str.replace().
- How do you detect outliers? → IQR rule (outside Q1 − 1.5·IQR and Q3 + 1.5·IQR), z-scores, or box plots.
- Why use Int64 instead of int64? → Int64 (capital I) is a nullable integer dtype that can hold missing values without becoming float.
### ✍️ Practice Task
- Load a messy CSV, follow the cleaning checklist, and write a short summary of what you changed.
