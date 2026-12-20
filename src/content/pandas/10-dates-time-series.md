## Dates & Time Series
Sales per month, daily active users, 7-day averages: time-based analysis needs proper datetime columns, resampling and rolling windows.
---
### 🔹 Converting to Datetime ⭐
```python
df = pd.DataFrame({
    "date": ["2024-06-01", "2024-06-03", "2024-06-15", "2024-07-02", "2024-07-20", "2024-08-05"],
    "amount": [2500, 1200, 4000, 800, 3000, 2200],
})
df["date"] = pd.to_datetime(df["date"])
print(df.dtypes)
print(pd.to_datetime("20/12/2026", format="%d/%m/%Y"))
print(pd.to_datetime(pd.Series(["2024-01-05", "not a date"]), errors="coerce").tolist())
# date      datetime64[us]
# amount             int64
# dtype: object
# 2026-12-20 00:00:00
# [Timestamp('2024-01-05 00:00:00'), NaT]
```
- Pass format= when you know it: faster and avoids day/month mix-ups
---
### 🔹 The .dt Accessor
```python
d = df["date"]
print(pd.DataFrame({
    "year": d.dt.year, "month": d.dt.month, "day_name": d.dt.day_name(),
    "quarter": d.dt.quarter, "week": d.dt.isocalendar().week,
}))
print(d.dt.strftime("%b %Y").tolist())
#    year  month  day_name  quarter  week
# 0  2024      6  Saturday        2    22
# 1  2024      6    Monday        2    23
# 2  2024      6  Saturday        2    24
# 3  2024      7   Tuesday        3    27
# 4  2024      7  Saturday        3    29
# 5  2024      8    Monday        3    32
# ['Jun 2024', 'Jun 2024', 'Jun 2024', 'Jul 2024', 'Jul 2024', 'Aug 2024']
```
---
### 🔹 Date Arithmetic
```python
print(df["date"].max() - df["date"].min())
print((pd.Timestamp("2024-12-31") - df["date"]).dt.days.tolist())
print((df["date"] + pd.Timedelta(days=7)).dt.date.tolist()[:2])
print((df["date"] + pd.DateOffset(months=1)).dt.date.tolist()[:2])
# 65 days 00:00:00
# [213, 211, 199, 182, 164, 148]
# [datetime.date(2024, 6, 8), datetime.date(2024, 6, 10)]
# [datetime.date(2024, 7, 1), datetime.date(2024, 7, 3)]
```
---
### 🔹 Filtering by Date
```python
ts = df.set_index("date")
print(ts.loc["2024-07"])                       # whole month
print(ts.loc["2024-06-02":"2024-07-05"])       # date range
print(df[df["date"].dt.month == 6]["amount"].sum())
#             amount
# date              
# 2024-07-02     800
# 2024-07-20    3000
#             amount
# date              
# 2024-06-03    1200
# 2024-06-15    4000
# 2024-07-02     800
# 7700
```
---
### 🔹 resample: Group by Time Period ⭐
> resample groups a time-indexed DataFrame into regular periods (day "D", week "W", month-end "ME", quarter "QE", year "YE") and aggregates each one, like groupby for time.
```python
print(ts.resample("ME")["amount"].sum())
print(ts.resample("ME")["amount"].agg(["sum", "count"]))
# date
# 2024-06-30    7700
# 2024-07-31    3800
# 2024-08-31    2200
# Freq: ME, Name: amount, dtype: int64
#              sum  count
# date                   
# 2024-06-30  7700      3
# 2024-07-31  3800      2
# 2024-08-31  2200      1
```
- Without a datetime index: df.groupby(df["date"].dt.to_period("M"))["amount"].sum()
---
### 🔹 Rolling Windows (Moving Averages) ⭐
```python
daily = pd.Series([10, 12, 9, 15, 20, 18, 25],
                  index=pd.date_range("2024-06-01", periods=7, freq="D"))
print(daily.rolling(window=3).mean().round(2))
print(daily.expanding().max().tolist())      # running max
# 2024-06-01      NaN
# 2024-06-02      NaN
# 2024-06-03    10.33
# 2024-06-04    12.00
# 2024-06-05    14.67
# 2024-06-06    17.67
# 2024-06-07    21.00
# Freq: D, dtype: float64
# [10.0, 12.0, 12.0, 15.0, 20.0, 20.0, 25.0]
```
---
### 🔹 shift, diff & pct_change
```python
monthly = pd.Series([1000, 1200, 900, 1500], index=pd.period_range("2024-01", periods=4, freq="M"))
print(pd.DataFrame({
    "sales": monthly,
    "prev": monthly.shift(1),
    "change": monthly.diff(),
    "growth_%": (monthly.pct_change() * 100).round(1),
}))
#          sales    prev  change  growth_%
# 2024-01   1000     NaN     NaN       NaN
# 2024-02   1200  1000.0   200.0      20.0
# 2024-03    900  1200.0  -300.0     -25.0
# 2024-04   1500   900.0   600.0      66.7
```
---
### 🔹 date_range & Filling Missing Dates
```python
visits = pd.Series([5, 8], index=pd.to_datetime(["2024-06-01", "2024-06-04"]))
full = visits.reindex(pd.date_range("2024-06-01", "2024-06-04"), fill_value=0)
print(full)
# 2024-06-01    5
# 2024-06-02    0
# 2024-06-03    0
# 2024-06-04    8
# Freq: D, dtype: int64
```
---
### 🎯 Interview Questions
- How do you convert a column to datetime? ⭐ → pd.to_datetime(df["col"], format=..., errors="coerce").
- What does resample do? ⭐ → Groups time-indexed data into regular periods (daily, weekly, monthly) and aggregates them.
- Difference between resample and groupby? → resample is groupby by time frequency on a datetime index and also creates empty periods; groupby groups by any key.
- How do you calculate a 7-day moving average? → series.rolling(7).mean().
- Difference between shift, diff and pct_change? → shift moves values by n periods; diff is value minus previous value; pct_change is the relative change.
- How do you extract month or weekday from a date column? → The .dt accessor: .dt.month, .dt.day_name(), .dt.year.
- How do you fill missing dates in a time series? → Reindex with pd.date_range (fill_value=0) or resample and then fillna / ffill.
### ✍️ Practice Task
- From an orders table, compute monthly revenue, month-over-month growth % and a 3-month rolling average.
