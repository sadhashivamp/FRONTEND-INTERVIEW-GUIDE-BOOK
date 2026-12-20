## Top Pandas Interview Questions
The Pandas questions asked most in data analyst and data scientist interviews, with short answers.
---
### 🎯 Interview Questions
- What is Pandas and why is it used? ⭐ → A Python library built on NumPy for loading, cleaning, transforming, analysing and exporting tabular data using Series and DataFrames.
- Difference between Series and DataFrame? ⭐ → A Series is a labeled 1-D array; a DataFrame is a labeled 2-D table of Series with possibly different dtypes.
- Difference between loc and iloc? ⭐ → loc selects by labels and includes the slice end; iloc selects by integer position and excludes the end.
- How do you handle missing data? ⭐ → Detect with isna().sum(); drop with dropna() or fill with fillna() (mean/median/mode/ffill/interpolate) depending on context.
- Explain groupby. ⭐ → Split-apply-combine: split rows by keys, apply an aggregation/transform to each group, combine results.
- Difference between merge, join and concat? ⭐ → merge joins on columns like SQL; join joins on index; concat stacks along rows or columns.
- Difference between agg and transform? → agg returns one row per group; transform returns a same-length result aligned to original rows.
- Difference between apply, map and applymap? → map works element-wise on a Series; apply runs a function on Series values or DataFrame rows/columns; applymap (DataFrame.map) works element-wise on a DataFrame.
- Difference between pivot and pivot_table? → pivot reshapes without aggregating and fails on duplicates; pivot_table aggregates duplicates and supports totals.
- What does melt do? → Converts wide data to long format.
- How do you remove duplicates? → drop_duplicates(subset=..., keep=...); duplicated() flags them.
- How do you rename columns? → df.rename(columns={"old": "new"}) or assign df.columns = [...].
- How do you change a column's dtype? → astype(), or pd.to_numeric / pd.to_datetime with errors="coerce".
- How do you filter rows by multiple conditions? → df[(c1) & (c2)] with & / | / ~ and parentheses, or df.query().
- How do you sort a DataFrame? → sort_values(by, ascending) or sort_index().
- How do you find the top N per group? → sort then groupby().head(N), or groupby()[col].nlargest(N).
- What is the difference between count() and size()? → count excludes NaN per column; size counts all rows.
- How do you read a big CSV efficiently? → usecols, dtype (category), chunksize, nrows; or Parquet / Polars / DuckDB.
- What is SettingWithCopyWarning / chained assignment? → Assigning through a chained selection may change a temporary copy; use df.loc[rows, col] = value. In pandas 3 Copy-on-Write makes chained assignment never work.
- What is the category dtype? → Stores repeated values as integer codes, saving memory and speeding up operations on low-cardinality columns.
- How do you work with dates? → pd.to_datetime, the .dt accessor, resample for periods, rolling for moving windows, shift/diff/pct_change for changes.
- What does value_counts() do? → Counts occurrences of each unique value (normalize=True for proportions).
- What does describe() return? → Summary statistics: count, mean, std, min, quartiles and max for numeric columns.
- How do you apply a condition to create a column? → np.where(cond, a, b), np.select for multiple, or df.loc[mask, col] = value.
- What is the index and why reset it? → Row labels used for alignment; reset_index() after filtering/grouping gives a clean 0..n-1 index and moves keys back to columns.
- How do you combine monthly CSV files into one DataFrame? → Read each with read_csv in a loop or list comprehension and pd.concat(list_of_dfs, ignore_index=True).
- Pandas vs SQL: when to use which? → SQL for querying and aggregating data inside databases (large, shared, indexed); Pandas for in-memory analysis, cleaning, feature engineering and ML in Python.
- What is the difference between NaN and None? → None is Python's null; Pandas represents missing numeric values as NaN (and NaT for datetimes, pd.NA for nullable types).
### ✍️ Practice Task
- Answer each question out loud with a one-line code example on a small DataFrame.
