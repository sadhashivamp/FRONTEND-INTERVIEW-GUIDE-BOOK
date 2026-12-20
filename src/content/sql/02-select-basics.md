## SELECT, WHERE & ORDER BY
Most SQL work is reading data: choosing columns, filtering rows, sorting and limiting. Master these clauses first.
---
### 🔹 SELECT ⭐
> SELECT chooses which columns to return, FROM says which table to read. * returns every column (avoid it in production code; list the columns you need).
```sql
SELECT name, salary FROM employees;
-- name   | salary
-- -------+-------
-- Ravi   | 120000
-- Anita  | 95000
-- Kiran  | 95000
-- Meena  | 70000
-- Arjun  | 65000
-- Sita   | 60000
-- Vikram | 50000
-- Divya  | 98000
```
---
### 🔹 Aliases & Expressions
```sql
SELECT name AS employee,
       salary / 12 AS monthly_salary,
       salary * 1.10 AS after_raise
FROM employees
WHERE dept_id = 1;
-- employee | monthly_salary | after_raise
-- ---------+----------------+-------------------
-- Ravi     | 10000          | 132000.0
-- Anita    | 7916           | 104500.00000000001
-- Kiran    | 7916           | 104500.00000000001
-- Divya    | 8166           | 107800.00000000001
```
---
### 🔹 WHERE: Filtering Rows ⭐
```sql
SELECT name, salary FROM employees WHERE salary > 80000;
-- name  | salary
-- ------+-------
-- Ravi  | 120000
-- Anita | 95000
-- Kiran | 95000
-- Divya | 98000
SELECT name, dept_id FROM employees WHERE dept_id = 1 AND salary < 100000;
-- name  | dept_id
-- ------+--------
-- Anita | 1
-- Kiran | 1
-- Divya | 1
SELECT name FROM employees WHERE dept_id = 2 OR dept_id = 3;
-- name
-- -----
-- Meena
-- Arjun
-- Sita
```
| Operator | Meaning |
| = , <> or != | Equal, not equal |
| > < >= <= | Comparisons |
| AND, OR, NOT | Combine conditions (AND runs before OR; use parentheses) |
| BETWEEN a AND b | Inclusive range |
| IN (...) | Matches any value in a list |
| LIKE | Pattern match: % any characters, _ one character |
| IS NULL / IS NOT NULL | Missing values |
---
### 🔹 IN, BETWEEN & LIKE
```sql
SELECT name FROM employees WHERE dept_id IN (2, 3);
-- name
-- -----
-- Meena
-- Arjun
-- Sita
SELECT name, hire_date FROM employees WHERE hire_date BETWEEN '2020-01-01' AND '2021-12-31';
-- name  | hire_date
-- ------+-----------
-- Anita | 2020-07-01
-- Kiran | 2021-01-15
-- Meena | 2020-11-20
SELECT name FROM employees WHERE name LIKE 'A%';
-- name
-- -----
-- Anita
-- Arjun
SELECT name FROM employees WHERE name LIKE '_i%';
-- name
-- ------
-- Kiran
-- Sita
-- Vikram
-- Divya
```
---
### 🔹 NULL Handling ⭐
> NULL means "unknown / missing". Any comparison with NULL (=, <>, >) gives UNKNOWN, not TRUE, so those rows are filtered out. Always test with IS NULL or IS NOT NULL.
```sql
SELECT name FROM employees WHERE dept_id = NULL;
-- name
-- ----
-- (0 rows)
SELECT name FROM employees WHERE dept_id IS NULL;
-- name
-- ------
-- Vikram
SELECT name FROM employees WHERE email IS NOT NULL AND dept_id <> 1;
-- name
-- -----
-- Meena
-- Sita
```
- dept_id <> 1 does not return Vikram, because NULL <> 1 is UNKNOWN
---
### 🔹 ORDER BY ⭐
```sql
SELECT name, salary FROM employees ORDER BY salary DESC, name ASC;
-- name   | salary
-- -------+-------
-- Ravi   | 120000
-- Divya  | 98000
-- Anita  | 95000
-- Kiran  | 95000
-- Meena  | 70000
-- Arjun  | 65000
-- Sita   | 60000
-- Vikram | 50000
```
- ASC is the default; you can sort by an alias or column position (ORDER BY 2)
- NULL placement differs by database (NULLS FIRST / NULLS LAST in PostgreSQL)
---
### 🔹 DISTINCT
```sql
SELECT DISTINCT dept_id FROM employees ORDER BY dept_id;
-- dept_id
-- -------
-- NULL
-- 1
-- 2
-- 3
SELECT COUNT(DISTINCT dept_id) AS departments_with_staff FROM employees;
-- departments_with_staff
-- ----------------------
-- 3
```
---
### 🔹 LIMIT / OFFSET (Top N & Pagination)
```sql
SELECT name, salary FROM employees ORDER BY salary DESC LIMIT 3;
-- name  | salary
-- ------+-------
-- Ravi  | 120000
-- Divya | 98000
-- Anita | 95000
SELECT name FROM employees ORDER BY id LIMIT 3 OFFSET 3;   -- page 2 with 3 rows per page
-- name
-- -----
-- Meena
-- Arjun
-- Sita
```
| Database | Top 3 syntax |
| MySQL, PostgreSQL, SQLite | LIMIT 3 |
| SQL Server | SELECT TOP 3 ... |
| Oracle / standard SQL | FETCH FIRST 3 ROWS ONLY |
---
### 🎯 Interview Questions
- Difference between WHERE and HAVING? → WHERE filters rows before grouping; HAVING filters groups after GROUP BY (it can use aggregates).
- Why does `WHERE col = NULL` return nothing? ⭐ → Comparisons with NULL give UNKNOWN; use IS NULL / IS NOT NULL.
- What do % and _ mean in LIKE? → % matches any number of characters; _ matches exactly one.
- Is BETWEEN inclusive? → Yes, both ends are included.
- How do you get the top 5 rows? → ORDER BY col DESC LIMIT 5 (TOP 5 in SQL Server, FETCH FIRST 5 ROWS ONLY in standard SQL).
- What does DISTINCT do? → Removes duplicate rows from the result (for the selected columns).
- Why avoid SELECT *? → It fetches unneeded data, breaks when columns change and prevents index-only scans; list columns explicitly.
### ✍️ Practice Task
- List employees hired after 2020 in Engineering, highest salary first.
- Find customers from Hyderabad whose name contains the letter 'n'.
