## JOINs
Joins combine rows from two or more tables using related columns. They are the single most asked SQL interview topic.
---
### 🔹 JOIN ⭐
> A JOIN combines rows from two tables based on a related column, usually a foreign key matching a primary key. The join type decides what happens to rows that have no match.
```text
INNER JOIN  → only matching rows               (A ∩ B)
LEFT JOIN   → all of A + matches from B        (A)
RIGHT JOIN  → all of B + matches from A        (B)
FULL JOIN   → all rows from both               (A ∪ B)
CROSS JOIN  → every combination                (A × B)
```
---
### 🔹 INNER JOIN ⭐
```sql
SELECT e.name, d.name AS department
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id
ORDER BY e.id;
-- name  | department
-- ------+------------
-- Ravi  | Engineering
-- Anita | Engineering
-- Kiran | Engineering
-- Meena | Sales
-- Arjun | Sales
-- Sita  | HR
-- Divya | Engineering
```
- Vikram (no department) and Marketing (no employees) are missing: inner join keeps only matches
---
### 🔹 LEFT JOIN ⭐
```sql
SELECT e.name, d.name AS department
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.id
ORDER BY e.id;
-- name   | department
-- -------+------------
-- Ravi   | Engineering
-- Anita  | Engineering
-- Kiran  | Engineering
-- Meena  | Sales
-- Arjun  | Sales
-- Sita   | HR
-- Vikram | NULL
-- Divya  | Engineering
```
---
### 🔹 RIGHT & FULL OUTER JOIN
```sql
SELECT e.name, d.name AS department
FROM employees e
RIGHT JOIN departments d ON e.dept_id = d.id
WHERE e.id IS NULL;           -- departments with nobody
-- name | department
-- -----+-----------
-- NULL | Marketing
SELECT e.name, d.name AS department
FROM employees e
FULL OUTER JOIN departments d ON e.dept_id = d.id
WHERE e.id IS NULL OR d.id IS NULL;
-- name   | department
-- -------+-----------
-- Vikram | NULL
-- NULL   | Marketing
```
- MySQL has no FULL OUTER JOIN: combine a LEFT JOIN and a RIGHT JOIN with UNION
- A RIGHT JOIN can always be rewritten as a LEFT JOIN by swapping the tables (most teams only use LEFT)
---
### 🔹 Anti-Join: Rows With No Match ⭐
```sql
-- customers who never ordered
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
-- name
-- ----
-- Amit
SELECT name FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);
-- name
-- ----
-- Amit
```
---
### 🔹 Self Join ⭐
> A self join joins a table to itself, using aliases to tell the two copies apart. Classic use: employees and their managers in the same table.
```sql
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id
ORDER BY e.id;
-- employee | manager
-- ---------+--------
-- Ravi     | NULL
-- Anita    | Ravi
-- Kiran    | Ravi
-- Meena    | Ravi
-- Arjun    | Meena
-- Sita     | Ravi
-- Vikram   | Meena
-- Divya    | Anita
```
```sql
-- employees who earn more than their manager
SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;
-- name  | salary | manager | manager_salary
-- ------+--------+---------+---------------
-- Divya | 98000  | Anita   | 95000
```
---
### 🔹 Joining Three Tables & Aggregating
```sql
SELECT c.city, COUNT(o.id) AS orders, COALESCE(SUM(o.amount), 0) AS revenue
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'delivered'
GROUP BY c.city
ORDER BY revenue DESC;
-- city      | orders | revenue
-- ----------+--------+--------
-- Hyderabad | 3      | 5200
-- Mumbai    | 3      | 2400
-- Bengaluru | 1      | 2200
-- Delhi     | 0      | 0
```
- A condition in ON (for a LEFT JOIN) keeps unmatched left rows; the same condition in WHERE would remove them
---
### 🔹 ON vs WHERE in a LEFT JOIN ⭐
```sql
SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id AND o.amount > 2000
ORDER BY c.id, o.id;
-- name   | order_id
-- -------+---------
-- Chinna | 101
-- Chinna | 105
-- Priya  | 103
-- Priya  | 107
-- Rahul  | NULL
-- Sneha  | NULL
-- Amit   | NULL
SELECT c.name, o.id AS order_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.amount > 2000
ORDER BY c.id, o.id;
-- name   | order_id
-- -------+---------
-- Chinna | 101
-- Chinna | 105
-- Priya  | 103
-- Priya  | 107
```
- The WHERE version turned the LEFT JOIN into an inner join, because NULL > 2000 is not true
---
### 🔹 CROSS JOIN
```sql
SELECT d.name, s.size
FROM departments d
CROSS JOIN (SELECT 'S' AS size UNION ALL SELECT 'L') s
WHERE d.id <= 2;
-- name        | size
-- ------------+-----
-- Engineering | S
-- Engineering | L
-- Sales       | S
-- Sales       | L
```
---
### 🎯 Interview Questions
- What are the types of joins? ⭐ → INNER (matches only), LEFT (all left + matches), RIGHT (all right + matches), FULL OUTER (all from both), CROSS (every combination), plus self joins.
- Difference between INNER JOIN and LEFT JOIN? ⭐ → INNER returns only matching rows; LEFT returns all rows of the left table with NULLs where there's no match.
- How do you find records in one table that aren't in another? ⭐ → LEFT JOIN ... WHERE right.id IS NULL, or NOT EXISTS (safer than NOT IN when NULLs are possible).
- What is a self join? → Joining a table to itself with aliases, e.g. employees to their managers.
- Why does adding a WHERE condition on the right table break a LEFT JOIN? → Unmatched rows have NULLs there, which fail the condition; put the condition in ON instead.
- What happens if join keys are duplicated? → Rows multiply (one-to-many or many-to-many), which can inflate SUMs; aggregate first or check uniqueness.
- How many rows does a CROSS JOIN of 4 and 5 rows return? → 20.
- Join vs subquery: which is faster? → Often the same after the optimizer rewrites them; joins are usually clearer for combining columns, EXISTS for existence checks.
### ✍️ Practice Task
- List every department with its headcount, including departments with 0 employees.
- Find customers who ordered in both June and July 2024.
