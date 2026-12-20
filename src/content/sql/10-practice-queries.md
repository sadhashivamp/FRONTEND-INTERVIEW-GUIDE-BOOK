## SQL Practice Queries
The classic SQL interview questions, all run on the sample database (employees, departments, customers, orders). Write your query first, then compare.
---
### ❓ 1. Second Highest Salary ⭐
```sql
-- Find the second highest distinct salary.
```
```sql
SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
-- second_highest
-- --------------
-- 98000
-- Alternative that also works for the Nth highest:
SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 1;
-- salary
-- ------
-- 98000
```
> The subquery removes the top salary, so MAX of the rest is the second highest. For the Nth highest, use DENSE_RANK or LIMIT 1 OFFSET N-1 with DISTINCT.
---
### ❓ 2. Nth Highest Salary with DENSE_RANK ⭐
```sql
-- Find everyone with the 3rd highest salary (ties included).
```
```sql
WITH ranked AS (
  SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT name, salary FROM ranked WHERE rnk = 3;
-- name  | salary
-- ------+-------
-- Anita | 95000
-- Kiran | 95000
```
> DENSE_RANK gives tied salaries the same rank without gaps, so both 95000 earners appear.
---
### ❓ 3. Highest Paid Employee in Each Department ⭐
```sql
-- Show department name, employee name and salary of the top earner(s).
```
```sql
WITH ranked AS (
  SELECT e.name, e.salary, d.name AS department,
         RANK() OVER (PARTITION BY e.dept_id ORDER BY e.salary DESC) AS rnk
  FROM employees e
  JOIN departments d ON d.id = e.dept_id
)
SELECT department, name, salary FROM ranked WHERE rnk = 1 ORDER BY salary DESC;
-- department  | name  | salary
-- ------------+-------+-------
-- Engineering | Ravi  | 120000
-- Sales       | Meena | 70000
-- HR          | Sita  | 60000
```
> Rank inside each department (PARTITION BY) and keep rank 1. A join with a GROUP BY MAX subquery also works.
---
### ❓ 4. Employees Earning More Than Their Department Average
```sql
-- Use a window average.
```
```sql
SELECT name, dept_id, salary, ROUND(dept_avg) AS dept_avg
FROM (
  SELECT name, dept_id, salary, AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg
  FROM employees
  WHERE dept_id IS NOT NULL
) t
WHERE salary > dept_avg;
-- name  | dept_id | salary | dept_avg
-- ------+---------+--------+---------
-- Ravi  | 1       | 120000 | 102000.0
-- Meena | 2       | 70000  | 67500.0
```
> A window function computes each department's average without collapsing rows, so you can compare each employee to it.
---
### ❓ 5. Employees Who Earn More Than Their Manager ⭐
```sql
-- Self join the employees table.
```
```sql
SELECT e.name AS employee, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;
-- employee | salary | manager | manager_salary
-- ---------+--------+---------+---------------
-- Divya    | 98000  | Anita   | 95000
```
> Join the table to itself: one copy as employees, one as managers.
---
### ❓ 6. Customers Who Never Ordered ⭐
```sql
-- Return customer names with no orders at all.
```
```sql
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
-- name
-- ----
-- Amit
```
> LEFT JOIN keeps every customer; rows with no matching order have NULL order columns. NOT EXISTS works too.
---
### ❓ 7. Find Duplicate Records ⭐
```sql
-- Find (customer_id, amount, order_date) combinations that appear more than once.
```
```sql
SELECT customer_id, amount, order_date, COUNT(*) AS times
FROM orders
GROUP BY customer_id, amount, order_date
HAVING COUNT(*) > 1;
-- customer_id | amount | order_date | times
-- ------------+--------+------------+------
-- 3           | 800    | 2024-08-05 | 2
-- Show the full duplicate rows:
SELECT * FROM orders
WHERE (customer_id, amount, order_date) IN (
  SELECT customer_id, amount, order_date FROM orders
  GROUP BY customer_id, amount, order_date HAVING COUNT(*) > 1
);
-- id  | customer_id | amount | status    | order_date
-- ----+-------------+--------+-----------+-----------
-- 108 | 3           | 800    | delivered | 2024-08-05
-- 109 | 3           | 800    | delivered | 2024-08-05
```
> GROUP BY the columns that define a duplicate and keep groups with HAVING COUNT(*) > 1.
---
### ❓ 8. Delete Duplicates, Keep the Lowest id
```sql
-- Remove repeated (customer_id, amount, order_date) rows, keeping the first one.
```
```sql
DELETE FROM orders
WHERE id NOT IN (
  SELECT MIN(id) FROM orders GROUP BY customer_id, amount, order_date
);
SELECT id, customer_id, amount, order_date FROM orders WHERE order_date = '2024-08-05';
-- id  | customer_id | amount | order_date
-- ----+-------------+--------+-----------
-- 107 | 2           | 2200   | 2024-08-05
-- 108 | 3           | 800    | 2024-08-05
```
> Keep the smallest id from each group and delete the rest. With window functions: delete rows where ROW_NUMBER() OVER (PARTITION BY ... ORDER BY id) > 1.
---
### ❓ 9. Department With the Highest Average Salary
```sql
-- Show the department name and its average salary.
```
```sql
SELECT d.name, ROUND(AVG(e.salary)) AS avg_salary
FROM employees e
JOIN departments d ON d.id = e.dept_id
GROUP BY d.name
ORDER BY avg_salary DESC
LIMIT 1;
-- name        | avg_salary
-- ------------+-----------
-- Engineering | 102000.0
```
---
### ❓ 10. Headcount per Department Including Empty Ones
```sql
-- Every department with its number of employees (0 if none).
```
```sql
SELECT d.name, COUNT(e.id) AS headcount
FROM departments d
LEFT JOIN employees e ON e.dept_id = d.id
GROUP BY d.name
ORDER BY headcount DESC, d.name;
-- name        | headcount
-- ------------+----------
-- Engineering | 4
-- Sales       | 2
-- HR          | 1
-- Marketing   | 0
```
> COUNT(e.id) counts only matched employees, so Marketing shows 0. COUNT(*) would wrongly show 1.
---
### ❓ 11. Managers With At Least Two Direct Reports
```sql
-- Show manager name and how many people report to them.
```
```sql
SELECT m.name AS manager, COUNT(*) AS reports
FROM employees e
JOIN employees m ON e.manager_id = m.id
GROUP BY m.id, m.name
HAVING COUNT(*) >= 2
ORDER BY reports DESC;
-- manager | reports
-- --------+--------
-- Ravi    | 4
-- Meena   | 2
```
---
### ❓ 12. Running Total of Revenue by Date ⭐
```sql
-- Delivered orders only, with a cumulative sum.
```
```sql
SELECT order_date, id, amount,
       SUM(amount) OVER (ORDER BY order_date, id) AS running_total
FROM orders
WHERE status = 'delivered'
ORDER BY order_date, id;
-- order_date | id  | amount | running_total
-- -----------+-----+--------+--------------
-- 2024-06-01 | 101 | 2500   | 2500
-- 2024-06-15 | 102 | 1200   | 3700
-- 2024-07-02 | 104 | 800    | 4500
-- 2024-07-11 | 106 | 1500   | 6000
-- 2024-08-05 | 107 | 2200   | 8200
-- 2024-08-05 | 108 | 800    | 9000
-- 2024-08-05 | 109 | 800    | 9800
```
---
### ❓ 13. Each Customer's First Order
```sql
-- Show customer name, first order date and that order's amount.
```
```sql
WITH firsts AS (
  SELECT customer_id, order_date, amount,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date, id) AS rn
  FROM orders
)
SELECT c.name, f.order_date, f.amount
FROM firsts f
JOIN customers c ON c.id = f.customer_id
WHERE f.rn = 1
ORDER BY f.order_date;
-- name   | order_date | amount
-- -------+------------+-------
-- Chinna | 2024-06-01 | 2500
-- Priya  | 2024-06-20 | 4000
-- Rahul  | 2024-07-02 | 800
-- Sneha  | 2024-07-11 | 1500
```
---
### ❓ 14. Orders per Status as Columns (Pivot)
```sql
-- One row per customer with delivered / pending / cancelled counts.
```
```sql
SELECT c.name,
       SUM(CASE WHEN o.status = 'delivered' THEN 1 ELSE 0 END) AS delivered,
       SUM(CASE WHEN o.status = 'pending'   THEN 1 ELSE 0 END) AS pending,
       SUM(CASE WHEN o.status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;
-- name   | delivered | pending | cancelled
-- -------+-----------+---------+----------
-- Chinna | 2         | 1       | 0
-- Priya  | 1         | 0       | 1
-- Rahul  | 3         | 0       | 0
-- Sneha  | 1         | 0       | 0
```
> Conditional aggregation (SUM + CASE) is the portable way to pivot rows into columns.
---
### ❓ 15. Month-over-Month Revenue Growth
```sql
-- Revenue per month (excluding cancelled) and % change from the previous month.
```
```sql
WITH monthly AS (
  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue
  FROM orders
  WHERE status <> 'cancelled'
  GROUP BY month
)
SELECT month, revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month)) / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct
FROM monthly;
-- month   | revenue | growth_pct
-- --------+---------+-----------
-- 2024-06 | 3700    | NULL
-- 2024-07 | 5300    | 43.2
-- 2024-08 | 3800    | -28.3
```
---
### ✍️ Practice Task
- Solve each query a second way (for example, a subquery instead of a window function) and check you get the same result.
