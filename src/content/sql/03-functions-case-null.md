## Functions, CASE & NULL Handling
Built-in functions transform values inside a query: text, numbers and dates. CASE adds if/else logic, and COALESCE handles missing values.
---
### 🔹 String Functions
```sql
SELECT name,
       UPPER(name) AS upper_name,
       LENGTH(name) AS len,
       SUBSTR(name, 1, 3) AS first3,
       name || ' (' || COALESCE(email, 'no email') || ')' AS label
FROM employees
WHERE id <= 5;
-- name  | upper_name | len | first3 | label
-- ------+------------+-----+--------+----------------------
-- Ravi  | RAVI       | 4   | Rav    | Ravi (ravi@pps.com)
-- Anita | ANITA      | 5   | Ani    | Anita (anita@pps.com)
-- Kiran | KIRAN      | 5   | Kir    | Kiran (kiran@pps.com)
-- Meena | MEENA      | 5   | Mee    | Meena (meena@pps.com)
-- Arjun | ARJUN      | 5   | Arj    | Arjun (no email)
```
| Task | SQLite / PostgreSQL | MySQL | SQL Server |
| Join text | CONCAT, or the double-pipe operator | CONCAT(a, b) | CONCAT or a + b |
| Length | LENGTH | LENGTH / CHAR_LENGTH | LEN |
| Part of text | SUBSTR / SUBSTRING | SUBSTRING | SUBSTRING |
| Trim spaces | TRIM, LTRIM, RTRIM | TRIM | TRIM |
| Replace | REPLACE | REPLACE | REPLACE |
---
### 🔹 Numeric Functions
```sql
SELECT ROUND(2490.456, 1) AS rounded,
       ABS(-50) AS absolute,
       10 / 4 AS int_division,
       10 / 4.0 AS real_division,
       10 % 3 AS remainder;
-- rounded | absolute | int_division | real_division | remainder
-- --------+----------+--------------+---------------+----------
-- 2490.5  | 50       | 2            | 2.5           | 1
```
- Integer / integer is integer division in SQLite, PostgreSQL and SQL Server; multiply by 1.0 or CAST to get decimals
---
### 🔹 Date Functions
```sql
SELECT order_date,
       strftime('%Y', order_date) AS year,
       strftime('%m', order_date) AS month,
       date(order_date, '+7 days') AS plus_week,
       julianday('2024-12-31') - julianday(order_date) AS days_to_year_end
FROM orders
LIMIT 3;
-- order_date | year | month | plus_week  | days_to_year_end
-- -----------+------+-------+------------+-----------------
-- 2024-06-01 | 2024 | 06    | 2024-06-08 | 213.0
-- 2024-06-15 | 2024 | 06    | 2024-06-22 | 199.0
-- 2024-06-20 | 2024 | 06    | 2024-06-27 | 194.0
```
| Task | PostgreSQL | MySQL | SQL Server |
| Today | CURRENT_DATE | CURDATE() | GETDATE() |
| Year | EXTRACT(YEAR FROM d) | YEAR(d) | YEAR(d) |
| Add days | d + INTERVAL '7 days' | DATE_ADD(d, INTERVAL 7 DAY) | DATEADD(day, 7, d) |
| Difference | d2 - d1 | DATEDIFF(d2, d1) | DATEDIFF(day, d1, d2) |
| Month start | DATE_TRUNC('month', d) | DATE_FORMAT(d, '%Y-%m-01') | DATETRUNC(month, d) |
---
### 🔹 CASE Expression ⭐
> CASE adds if/else logic inside a query. It checks WHEN conditions in order and returns the first matching THEN value, or ELSE (NULL if there is no ELSE).
```sql
SELECT name, salary,
       CASE
         WHEN salary >= 100000 THEN 'High'
         WHEN salary >= 70000 THEN 'Medium'
         ELSE 'Low'
       END AS band
FROM employees
ORDER BY salary DESC;
-- name   | salary | band
-- -------+--------+-------
-- Ravi   | 120000 | High
-- Divya  | 98000  | Medium
-- Anita  | 95000  | Medium
-- Kiran  | 95000  | Medium
-- Meena  | 70000  | Medium
-- Arjun  | 65000  | Low
-- Sita   | 60000  | Low
-- Vikram | 50000  | Low
```
---
### 🔹 CASE Inside Aggregates (Conditional Counting) ⭐
```sql
SELECT COUNT(*) AS total_orders,
       SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS delivered,
       SUM(CASE WHEN status = 'cancelled' THEN amount ELSE 0 END) AS cancelled_value
FROM orders;
-- total_orders | delivered | cancelled_value
-- -------------+-----------+----------------
-- 9            | 7         | 4000
```
---
### 🔹 COALESCE, NULLIF & NULL Math ⭐
> COALESCE(a, b, c) returns the first non-NULL value. NULLIF(a, b) returns NULL if a equals b (handy to avoid divide-by-zero). Any arithmetic with NULL gives NULL.
```sql
SELECT name,
       email,
       COALESCE(email, 'not provided') AS email_safe,
       COALESCE(dept_id, 0) AS dept,
       salary + NULL AS null_math
FROM employees
WHERE email IS NULL OR dept_id IS NULL;
-- name   | email          | email_safe     | dept | null_math
-- -------+----------------+----------------+------+----------
-- Arjun  | NULL           | not provided   | 2    | NULL
-- Vikram | vikram@pps.com | vikram@pps.com | 0    | NULL
SELECT 100 / NULLIF(0, 0) AS safe_divide;
-- safe_divide
-- -----------
-- NULL
```
- IFNULL (MySQL, SQLite) and ISNULL (SQL Server) are two-argument versions of COALESCE
---
### 🔹 CAST (Type Conversion)
```sql
SELECT CAST('42' AS INTEGER) + 1 AS num,
       CAST(95000 AS REAL) / 12 AS monthly,
       CAST(2024 AS TEXT) || '-Q1' AS label;
-- num | monthly           | label
-- ----+-------------------+--------
-- 43  | 7916.666666666667 | 2024-Q1
```
---
### 🎯 Interview Questions
- What does COALESCE do? ⭐ → Returns the first non-NULL argument, commonly used to replace NULLs with defaults.
- What is the CASE statement? ⭐ → SQL's if/else expression: CASE WHEN cond THEN value ... ELSE default END, usable in SELECT, WHERE, ORDER BY and aggregates.
- What is the result of NULL + 10? → NULL; arithmetic and comparisons with NULL produce NULL/UNKNOWN.
- How do you avoid division by zero? → Divide by NULLIF(denominator, 0), which turns 0 into NULL so the result is NULL instead of an error.
- How do you count rows that meet a condition? → SUM(CASE WHEN cond THEN 1 ELSE 0 END), or COUNT(CASE WHEN cond THEN 1 END), or FILTER (WHERE ...) in PostgreSQL.
- Why does 10 / 4 return 2? → Integer division in many databases; use 10 / 4.0 or CAST to a decimal type.
### ✍️ Practice Task
- Label each order as 'Small' (< 1000), 'Medium' (< 3000) or 'Large', and count orders per label.
