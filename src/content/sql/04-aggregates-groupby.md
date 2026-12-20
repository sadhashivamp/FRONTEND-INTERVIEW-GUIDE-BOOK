## Aggregates, GROUP BY & HAVING
Totals, averages and counts per group are the heart of reporting. Know the difference between WHERE and HAVING and the logical order SQL runs in.
---
### 🔹 Aggregate Functions ⭐
> Aggregate functions compute one value from many rows: COUNT, SUM, AVG, MIN, MAX. They ignore NULL values (except COUNT(*), which counts rows).
```sql
SELECT COUNT(*) AS employees,
       COUNT(email) AS with_email,
       COUNT(dept_id) AS with_dept,
       SUM(salary) AS payroll,
       ROUND(AVG(salary), 0) AS avg_salary,
       MIN(salary) AS lowest,
       MAX(salary) AS highest
FROM employees;
-- employees | with_email | with_dept | payroll | avg_salary | lowest | highest
-- ----------+------------+-----------+---------+------------+--------+--------
-- 8         | 7          | 7         | 653000  | 81625.0    | 50000  | 120000
```
- COUNT(*) counts rows; COUNT(column) counts non-NULL values; COUNT(DISTINCT column) counts unique non-NULL values
---
### 🔹 GROUP BY ⭐
> GROUP BY puts rows with the same value(s) into groups so aggregates are calculated per group. Every selected column must either be in GROUP BY or inside an aggregate function.
```sql
SELECT dept_id, COUNT(*) AS headcount, SUM(salary) AS payroll, ROUND(AVG(salary)) AS avg_salary
FROM employees
GROUP BY dept_id
ORDER BY payroll DESC;
-- dept_id | headcount | payroll | avg_salary
-- --------+-----------+---------+-----------
-- 1       | 4         | 408000  | 102000.0
-- 2       | 2         | 135000  | 67500.0
-- 3       | 1         | 60000   | 60000.0
-- NULL    | 1         | 50000   | 50000.0
```
- NULL values form their own group (Vikram's NULL department)
---
### 🔹 Group by Multiple Columns
```sql
SELECT customer_id, status, COUNT(*) AS orders, SUM(amount) AS total
FROM orders
GROUP BY customer_id, status
ORDER BY customer_id, status;
-- customer_id | status    | orders | total
-- ------------+-----------+--------+------
-- 1           | delivered | 2      | 3700
-- 1           | pending   | 1      | 3000
-- 2           | cancelled | 1      | 4000
-- 2           | delivered | 1      | 2200
-- 3           | delivered | 3      | 2400
-- 4           | delivered | 1      | 1500
```
---
### 🔹 HAVING: Filter Groups ⭐
> HAVING filters groups after aggregation, so it can use aggregate functions. WHERE filters individual rows before grouping and cannot use aggregates.
```sql
SELECT customer_id, COUNT(*) AS orders, SUM(amount) AS total
FROM orders
WHERE status = 'delivered'          -- rows first
GROUP BY customer_id
HAVING COUNT(*) >= 2                -- then groups
ORDER BY total DESC;
-- customer_id | orders | total
-- ------------+--------+------
-- 1           | 2      | 3700
-- 3           | 3      | 2400
```
| | WHERE | HAVING |
| Filters | Rows | Groups |
| Runs | Before GROUP BY | After GROUP BY |
| Aggregates allowed | ❌ | ✅ |
---
### 🔹 Logical Order of Execution ⭐
> SQL is written SELECT first, but logically runs in this order. It explains why a SELECT alias can't be used in WHERE but can be used in ORDER BY.
1. FROM / JOIN → get the rows
2. WHERE → filter rows
3. GROUP BY → make groups
4. HAVING → filter groups
5. SELECT → compute columns and aliases (window functions run here)
6. DISTINCT → remove duplicates
7. ORDER BY → sort (aliases allowed)
8. LIMIT / OFFSET → cut the result
---
### 🔹 Monthly Report Example
```sql
SELECT strftime('%Y-%m', order_date) AS month,
       COUNT(*) AS orders,
       SUM(amount) AS revenue,
       ROUND(AVG(amount), 1) AS avg_order
FROM orders
WHERE status <> 'cancelled'
GROUP BY month
ORDER BY month;
-- month   | orders | revenue | avg_order
-- --------+--------+---------+----------
-- 2024-06 | 2      | 3700    | 1850.0
-- 2024-07 | 3      | 5300    | 1766.7
-- 2024-08 | 3      | 3800    | 1266.7
```
---
### 🔹 Common Mistake: Non-aggregated Column
```sql
-- PostgreSQL
-- ❌ ERROR: column "name" must appear in the GROUP BY clause or be used in an aggregate function
SELECT dept_id, name, MAX(salary) FROM employees GROUP BY dept_id;
```
- To get the name of the top earner per group, use a window function or a join (see those topics)
---
### 🎯 Interview Questions
- Difference between WHERE and HAVING? ⭐ → WHERE filters rows before grouping and can't use aggregates; HAVING filters groups after GROUP BY and can.
- Difference between COUNT(*), COUNT(col) and COUNT(DISTINCT col)? ⭐ → All rows; non-NULL values in col; unique non-NULL values in col.
- What is the logical order of execution of a SELECT? ⭐ → FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.
- Can you use a column alias in WHERE? → No, WHERE runs before SELECT; use the expression, a subquery/CTE, or HAVING/ORDER BY where aliases are visible.
- Do aggregate functions include NULL? → No, they ignore NULLs (except COUNT(*)); AVG divides by the count of non-NULL values.
- Can you select a column that's not in GROUP BY? → Not in standard SQL unless it's aggregated (MySQL may allow it with unpredictable values).
### ✍️ Practice Task
- Find departments whose average salary is above 70,000 and show their headcount.
- Show revenue per customer per month for delivered orders only.
