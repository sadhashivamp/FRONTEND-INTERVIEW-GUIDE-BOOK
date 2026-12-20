## Window Functions
Window functions calculate across related rows without collapsing them: rankings, running totals, previous values and moving averages. They are the most asked "advanced SQL" topic.
---
### 🔹 Window Function ⭐
> A window function performs a calculation across a set of rows related to the current row (the window) defined by OVER(). Unlike GROUP BY, it keeps every row and adds the result as a new column.
```sql
SELECT name, dept_id, salary,
       AVG(salary) OVER () AS company_avg,
       AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg
FROM employees
WHERE dept_id IS NOT NULL
ORDER BY dept_id, salary DESC;
-- name  | dept_id | salary | company_avg       | dept_avg
-- ------+---------+--------+-------------------+---------
-- Ravi  | 1       | 120000 | 86142.85714285714 | 102000.0
-- Divya | 1       | 98000  | 86142.85714285714 | 102000.0
-- Anita | 1       | 95000  | 86142.85714285714 | 102000.0
-- Kiran | 1       | 95000  | 86142.85714285714 | 102000.0
-- Meena | 2       | 70000  | 86142.85714285714 | 67500.0
-- Arjun | 2       | 65000  | 86142.85714285714 | 67500.0
-- Sita  | 3       | 60000  | 86142.85714285714 | 60000.0
```
- PARTITION BY splits rows into groups (like GROUP BY but without collapsing)
- ORDER BY inside OVER sets the order for rankings and running calculations
---
### 🔹 ROW_NUMBER vs RANK vs DENSE_RANK ⭐
```sql
SELECT name, salary,
       ROW_NUMBER() OVER (ORDER BY salary DESC) AS row_num,
       RANK()       OVER (ORDER BY salary DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk
FROM employees;
-- name   | salary | row_num | rnk | dense_rnk
-- -------+--------+---------+-----+----------
-- Ravi   | 120000 | 1       | 1   | 1
-- Divya  | 98000  | 2       | 2   | 2
-- Anita  | 95000  | 3       | 3   | 3
-- Kiran  | 95000  | 4       | 3   | 3
-- Meena  | 70000  | 5       | 5   | 4
-- Arjun  | 65000  | 6       | 6   | 5
-- Sita   | 60000  | 7       | 7   | 6
-- Vikram | 50000  | 8       | 8   | 7
```
| Function | Ties | Example for 120k, 98k, 95k, 95k, 70k |
| ROW_NUMBER | Always unique | 1, 2, 3, 4, 5 |
| RANK | Same rank, then gaps | 1, 2, 3, 3, 5 |
| DENSE_RANK | Same rank, no gaps | 1, 2, 3, 3, 4 |
---
### 🔹 Top N per Group ⭐
```sql
WITH ranked AS (
  SELECT name, dept_id, salary,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
  FROM employees
  WHERE dept_id IS NOT NULL
)
SELECT dept_id, name, salary FROM ranked WHERE rnk = 1 ORDER BY dept_id;
-- dept_id | name  | salary
-- --------+-------+-------
-- 1       | Ravi  | 120000
-- 2       | Meena | 70000
-- 3       | Sita  | 60000
```
- You can't use a window function in WHERE directly (it runs after WHERE), so wrap it in a CTE or subquery
---
### 🔹 Running Totals & Moving Averages ⭐
```sql
SELECT id, order_date, amount,
       SUM(amount) OVER (ORDER BY order_date, id) AS running_total,
       ROUND(AVG(amount) OVER (ORDER BY order_date, id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS moving_avg_3
FROM orders
ORDER BY order_date, id;
-- id  | order_date | amount | running_total | moving_avg_3
-- ----+------------+--------+---------------+-------------
-- 101 | 2024-06-01 | 2500   | 2500          | 2500.0
-- 102 | 2024-06-15 | 1200   | 3700          | 1850.0
-- 103 | 2024-06-20 | 4000   | 7700          | 2566.7
-- 104 | 2024-07-02 | 800    | 8500          | 2000.0
-- 105 | 2024-07-10 | 3000   | 11500         | 2600.0
-- 106 | 2024-07-11 | 1500   | 13000         | 1766.7
-- 107 | 2024-08-05 | 2200   | 15200         | 2233.3
-- 108 | 2024-08-05 | 800    | 16000         | 1500.0
-- 109 | 2024-08-05 | 800    | 16800         | 1266.7
```
```sql
SELECT customer_id, id, amount,
       SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date, id) AS customer_running_total
FROM orders
ORDER BY customer_id, order_date, id;
-- customer_id | id  | amount | customer_running_total
-- ------------+-----+--------+-----------------------
-- 1           | 101 | 2500   | 2500
-- 1           | 102 | 1200   | 3700
-- 1           | 105 | 3000   | 6700
-- 2           | 103 | 4000   | 4000
-- 2           | 107 | 2200   | 6200
-- 3           | 104 | 800    | 800
-- 3           | 108 | 800    | 1600
-- 3           | 109 | 800    | 2400
-- 4           | 106 | 1500   | 1500
```
---
### 🔹 LAG & LEAD ⭐
> LAG(col, n) reads the value n rows before the current row; LEAD(col, n) reads n rows after. Used for month-over-month change, gaps between events, and comparing with the previous row.
```sql
WITH monthly AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
  FROM orders
  WHERE status <> 'cancelled'
  GROUP BY month
)
SELECT month, revenue,
       LAG(revenue) OVER (ORDER BY month) AS prev_month,
       revenue - LAG(revenue) OVER (ORDER BY month) AS change,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct,
       LEAD(revenue) OVER (ORDER BY month) AS next_month
FROM monthly;
-- month   | revenue | prev_month | change | growth_pct | next_month
-- --------+---------+------------+--------+------------+-----------
-- 2024-06 | 3700    | NULL       | NULL   | NULL       | 5300
-- 2024-07 | 5300    | 3700       | 1600   | 43.2       | 3800
-- 2024-08 | 3800    | 5300       | -1500  | -28.3      | NULL
```
---
### 🔹 Percent of Total, NTILE & FIRST_VALUE
```sql
SELECT name, salary,
       ROUND(100.0 * salary / SUM(salary) OVER (), 1) AS pct_of_payroll,
       NTILE(4) OVER (ORDER BY salary DESC) AS quartile,
       FIRST_VALUE(name) OVER (ORDER BY salary DESC) AS top_earner
FROM employees
ORDER BY salary DESC;
-- name   | salary | pct_of_payroll | quartile | top_earner
-- -------+--------+----------------+----------+-----------
-- Ravi   | 120000 | 18.4           | 1        | Ravi
-- Divya  | 98000  | 15.0           | 1        | Ravi
-- Anita  | 95000  | 14.5           | 2        | Ravi
-- Kiran  | 95000  | 14.5           | 2        | Ravi
-- Meena  | 70000  | 10.7           | 3        | Ravi
-- Arjun  | 65000  | 10.0           | 3        | Ravi
-- Sita   | 60000  | 9.2            | 4        | Ravi
-- Vikram | 50000  | 7.7            | 4        | Ravi
```
---
### 🔹 Frame Clause
- ROWS BETWEEN 2 PRECEDING AND CURRENT ROW → last 3 rows
- ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW → running total (the default with ORDER BY is RANGE ..., which treats ties together)
- ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING → whole partition (needed for LAST_VALUE)
---
### ⚖️ GROUP BY vs Window Function
| | GROUP BY | Window function |
| Rows returned | One per group | Every row |
| Keeps detail columns | ❌ | ✅ |
| Typical use | Totals per group | Rankings, running totals, % of group, previous row |
---
### 🎯 Interview Questions
- What is a window function? ⭐ → A function computed over a set of rows related to the current row using OVER(), without collapsing rows like GROUP BY.
- Difference between ROW_NUMBER, RANK and DENSE_RANK? ⭐ → ROW_NUMBER is always unique; RANK gives ties the same rank and skips the next numbers; DENSE_RANK gives ties the same rank without gaps.
- What does PARTITION BY do? → Splits rows into groups for the window calculation, restarting the function for each group.
- How do you find the top N records per group? ⭐ → Rank with ROW_NUMBER/DENSE_RANK() OVER (PARTITION BY group ORDER BY value DESC) in a CTE, then filter rank <= N.
- What do LAG and LEAD do? → Return a value from a previous (LAG) or following (LEAD) row, for comparisons like month-over-month change.
- How do you calculate a running total? → SUM(col) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW).
- Why can't you filter on a window function in WHERE? → Window functions are evaluated after WHERE (in SELECT); filter in an outer query or CTE (or QUALIFY in Snowflake/BigQuery).
### ✍️ Practice Task
- For each customer, show each order with its order number (1st, 2nd...) and the days since their previous order.
