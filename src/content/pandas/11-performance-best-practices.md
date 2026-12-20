## Performance & Best Practices
Pandas code that works on 1,000 rows can crawl on 10 million. These habits keep it fast, memory-friendly and free of copy bugs.
---
### 🔹 Vectorize Instead of Looping ⭐
```python
import time
n = 200_000
df = pd.DataFrame({"price": np.random.default_rng(0).integers(100, 1000, n), "qty": 3})

t = time.perf_counter()
slow = [row.price * row.qty for row in df.itertuples()]
loop_time = time.perf_counter() - t

t = time.perf_counter()
fast = df["price"] * df["qty"]
vec_time = time.perf_counter() - t
print("vectorized is at least 10x faster:", loop_time / vec_time > 10)
# vectorized is at least 10x faster: True
```
- Speed ranking: vectorized ops > NumPy functions > map/apply > itertuples > iterrows (slowest)
---
### 🔹 Use Smaller dtypes & category ⭐
```python
cities = pd.DataFrame({"city": np.random.default_rng(1).choice(["Hyderabad", "Mumbai", "Delhi"], 100_000)})
before = cities.memory_usage(deep=True).sum()
cities["city"] = cities["city"].astype("category")
after = cities.memory_usage(deep=True).sum()
print(f"{before / after:.0f}x smaller")
nums = pd.Series(np.arange(1000), dtype="int64")
print(nums.memory_usage(index=False), pd.to_numeric(nums, downcast="integer").memory_usage(index=False))
# 56x smaller
# 8000 2000
```
- category is ideal for text columns with few unique values (city, status, gender)
---
### 🔹 Copy-on-Write & Chained Assignment ⭐
> Chained assignment like df[df["a"] > 0]["b"] = 1 changes a temporary copy, not df. In pandas 3, Copy-on-Write is the default: any derived DataFrame behaves like a copy, so chained assignment never updates the original. Always use a single df.loc[rows, col] = value.
```python
df2 = pd.DataFrame({"a": [1, -2, 3], "b": [0, 0, 0]})
df2[df2["a"] > 0]["b"] = 1           # ❌ no effect on df2
print(df2["b"].tolist())
df2.loc[df2["a"] > 0, "b"] = 1       # ✅
print(df2["b"].tolist())
# [0, 0, 0]
# [1, 0, 1]
```
- pandas 3 warns with ChainedAssignmentError; older versions showed SettingWithCopyWarning. Take an explicit .copy() when you want an independent subset
---
### 🔹 Method Chaining for Readable Pipelines
```python
raw = pd.DataFrame({
    "City": [" hyderabad", "Mumbai ", "hyderabad", None],
    "Amount": ["1,200", "800", "1,500", "300"],
})
clean = (
    raw
    .rename(columns=str.lower)
    .dropna(subset=["city"])
    .assign(
        city=lambda d: d["city"].str.strip().str.title(),
        amount=lambda d: d["amount"].str.replace(",", "").astype(int),
    )
    .groupby("city", as_index=False)["amount"].sum()
)
print(clean)
#         city  amount
# 0  Hyderabad    2700
# 1     Mumbai     800
```
---
### 🔹 Other Tips
- Read only needed columns (usecols) and set dtypes when loading
- Filter early so later steps process fewer rows
- Use Parquet instead of CSV for large intermediate files
- Avoid inplace=True; it doesn't save memory and breaks chaining
- Use df.query / df.eval for readable expressions on big frames
- Prefer merge with validate= to catch duplicate keys
- For data bigger than memory: chunks, Polars, DuckDB or Dask
- Check with df.info(memory_usage="deep") and %timeit
---
### 🔹 iterrows vs itertuples vs vectorized
```python
small = pd.DataFrame({"a": [1, 2], "b": [3, 4]})
for idx, row in small.iterrows():        # row is a Series (slow, dtypes may change)
    print(idx, row["a"] + row["b"])
for row in small.itertuples(index=False):  # row is a namedtuple (faster)
    print(row.a + row.b)
print((small["a"] + small["b"]).tolist())  # vectorized (fastest)
# 0 4
# 1 6
# 4
# 6
# [4, 6]
```
---
### 🎯 Interview Questions
- How do you speed up slow Pandas code? ⭐ → Replace loops/apply with vectorized operations, use proper dtypes (category, downcasting), load only needed columns, filter early, and use Parquet; profile first.
- What is SettingWithCopyWarning / chained assignment? ⭐ → Assigning through a chain like df[mask]["col"] = x may modify a temporary copy. Use df.loc[mask, "col"] = x. In pandas 3 Copy-on-Write makes chained assignment never work.
- What is Copy-on-Write? → Derived DataFrames act as copies; data is only physically copied when one of them is modified, avoiding accidental shared changes.
- Why use the category dtype? → It stores repeated strings as integer codes plus a lookup table, cutting memory and speeding up groupby.
- iterrows vs itertuples? → iterrows yields (index, Series) and is slow; itertuples yields namedtuples and is much faster. Vectorization beats both.
- Is inplace=True faster? → Usually not; most operations still create a copy internally, and it prevents method chaining.
### ✍️ Practice Task
- Take a slow apply-based transformation from your code and rewrite it with vectorized operations; time both.
