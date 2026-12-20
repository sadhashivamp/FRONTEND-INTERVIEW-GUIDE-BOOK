## Subqueries, CTEs & Set Operations
Break hard questions into steps: a subquery is a query inside a query, a CTE gives that step a name, and UNION combines results.
---
### 🔹 Subquery ⭐
> A subquery is a SELECT nested inside another statement. It can return a single value (scalar), a list (used with IN) or a table (used in FROM).
```sql
-- employees earning above the company average (scalar subquery)
SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees)
ORDER BY salary DESC;
-- name  | salary
-- ------+-------
-- Ravi  | 120000
-- Divya | 98000
-- Anita | 95000
-- Kiran | 95000
```
```sql
-- employees in departments located in Hyderabad (list subquery)
SELECT name FROM employees
WHERE dept_id IN (SELECT id FROM departments WHERE location = 'Hyderabad');
-- name
-- -----
-- Ravi
-- Anita
-- Kiran
-- Sita
-- Divya
```
```sql
-- derived table in FROM
SELECT dept_id, avg_salary
FROM (SELECT dept_id, AVG(salary) AS avg_salary FROM employees GROUP BY dept_id) t
WHERE avg_salary > 70000;
-- dept_id | avg_salary
-- --------+-----------
-- 1       | 102000.0
```
---
### 🔹 Correlated Subquery ⭐
> A correlated subquery refers to columns of the outer query, so it runs once per outer row. Powerful but can be slow on big tables; joins or window functions are often faster.
```sql
-- employees earning above their own department's average
SELECT e.name, e.dept_id, e.salary
FROM employees e
WHERE e.salary > (SELECT AVG(salary) FROM employees x WHERE x.dept_id = e.dept_id);
-- name  | dept_id | salary
-- ------+---------+-------
-- Ravi  | 1       | 120000
-- Meena | 2       | 70000
```
---
### 🔹 EXISTS vs IN ⭐
```sql
SELECT name FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id AND o.amount >= 3000);
-- name
-- ------
-- Chinna
-- Priya
```
- EXISTS stops at the first match and handles NULLs safely
- NOT IN returns no rows at all if the subquery contains a NULL; prefer NOT EXISTS
```sql
-- departments with no employees: NOT IN breaks because Vikram's dept_id is NULL
SELECT name FROM departments WHERE id NOT IN (SELECT dept_id FROM employees);
-- name
-- ----
-- (0 rows)
SELECT name FROM departments d WHERE NOT EXISTS (SELECT 1 FROM employees e WHERE e.dept_id = d.id);
-- name
-- ---------
-- Marketing
```
---
### 🔹 CTE (Common Table Expression) ⭐
> A CTE, written WITH name AS (...), is a named temporary result used by the main query. It makes long queries readable step by step and can be referenced several times.
```sql
WITH dept_stats AS (
  SELECT dept_id, COUNT(*) AS headcount, AVG(salary) AS avg_salary
  FROM employees
  WHERE dept_id IS NOT NULL
  GROUP BY dept_id
),
big_depts AS (
  SELECT * FROM dept_stats WHERE headcount >= 2
)
SELECT d.name, b.headcount, ROUND(b.avg_salary) AS avg_salary
FROM big_depts b
JOIN departments d ON d.id = b.dept_id
ORDER BY avg_salary DESC;
-- name        | headcount | avg_salary
-- ------------+-----------+-----------
-- Engineering | 4         | 102000.0
-- Sales       | 2         | 67500.0
```
---
### 🔹 Recursive CTE
> A recursive CTE refers to itself to walk hierarchies (org charts, categories) or generate series.
```sql
WITH RECURSIVE chain AS (
  SELECT id, name, manager_id, 0 AS level FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name, e.manager_id, c.level + 1
  FROM employees e
  JOIN chain c ON e.manager_id = c.id
)
SELECT level, name FROM chain ORDER BY level, name;
-- level | name
-- ------+-------
-- 0     | Ravi
-- 1     | Anita
-- 1     | Kiran
-- 1     | Meena
-- 1     | Sita
-- 2     | Arjun
-- 2     | Divya
-- 2     | Vikram
```
```sql
WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 5)
SELECT n FROM nums;
-- n
-- -
-- 1
-- 2
-- 3
-- 4
-- 5
```
---
### 🔹 UNION, UNION ALL, INTERSECT, EXCEPT ⭐
```sql
SELECT city FROM customers
UNION
SELECT location FROM departments WHERE location IS NOT NULL;
-- city
-- ---------
-- Bengaluru
-- Delhi
-- Hyderabad
-- Mumbai
SELECT city FROM customers WHERE city = 'Hyderabad'
UNION ALL
SELECT location FROM departments WHERE location = 'Hyderabad';
-- city
-- ---------
-- Hyderabad
-- Hyderabad
-- Hyderabad
-- Hyderabad
SELECT city FROM customers
INTERSECT
SELECT location FROM departments;
-- city
-- ---------
-- Hyderabad
-- Mumbai
SELECT city FROM customers
EXCEPT
SELECT location FROM departments;
-- city
-- ---------
-- Bengaluru
-- Delhi
```
- UNION removes duplicates (slower); UNION ALL keeps them (faster). Both need the same number of columns with compatible types
- EXCEPT is called MINUS in Oracle
---
### ⚖️ Subquery vs CTE vs Join
| | Subquery | CTE | Join |
| Readability | Hard when nested | Best for multi-step logic | Good for combining columns |
| Reuse in same query | ❌ repeat it | ✅ reference by name | — |
| Recursion | ❌ | ✅ WITH RECURSIVE | ❌ |
| Performance | Usually similar after optimization | Usually similar | Usually similar |
---
### 🎯 Interview Questions
- What is a subquery? → A query nested inside another query, returning a value, a list or a table.
- What is a correlated subquery? ⭐ → A subquery that references the outer query's columns and is evaluated per outer row.
- What is a CTE and why use it? ⭐ → A named temporary result (WITH ... AS) that makes complex queries readable and reusable within one statement; it also supports recursion.
- Difference between UNION and UNION ALL? ⭐ → UNION removes duplicates; UNION ALL keeps all rows and is faster.
- Difference between IN and EXISTS? → IN compares against a list of values; EXISTS checks if any row exists and stops at the first match. NOT IN fails with NULLs; NOT EXISTS doesn't.
- What is a recursive CTE used for? → Hierarchies like org charts or category trees, and generating sequences.
- CTE vs temporary table? → A CTE exists only for one statement; a temp table is stored for the session and can be indexed and reused across queries.
### ✍️ Practice Task
- Using a CTE, find customers whose total delivered spend is above the average customer spend.
