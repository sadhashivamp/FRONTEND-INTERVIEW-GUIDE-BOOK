## Creating & Changing Data: DDL, DML & Constraints
Create tables with the right types and constraints, then insert, update and delete data safely. Also covers the classic DELETE vs TRUNCATE vs DROP question.
---
### 🔹 CREATE TABLE & Constraints ⭐
> Constraints are rules the database enforces on data: PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK and DEFAULT. They stop bad data from getting in, whatever the application does.
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  sku TEXT UNIQUE,
  price REAL CHECK (price > 0),
  category TEXT DEFAULT 'general',
  dept_id INTEGER REFERENCES departments(id)
);
INSERT INTO products (id, name, sku, price) VALUES (1, 'Shoes', 'SH-01', 1500);
SELECT * FROM products;
-- id | name  | sku   | price  | category | dept_id
-- ---+-------+-------+--------+----------+--------
-- 1  | Shoes | SH-01 | 1500.0 | general  | NULL
```
| Constraint | Rule |
| PRIMARY KEY | Unique + NOT NULL row identifier |
| FOREIGN KEY | Value must exist in the referenced table |
| NOT NULL | Value required |
| UNIQUE | No duplicate values |
| CHECK | Value must satisfy a condition |
| DEFAULT | Value used when none is given |
---
### 🔹 Constraints in Action
```sql
-- Fails on purpose: the second insert breaks the UNIQUE rule
CREATE TABLE products (id INTEGER PRIMARY KEY, sku TEXT UNIQUE, price REAL CHECK (price > 0));
INSERT INTO products VALUES (1, 'SH-01', 1500);
INSERT INTO products VALUES (2, 'SH-01', 900);
```
```text
Error: UNIQUE constraint failed: products.sku
INSERT ... VALUES (3, 'WT-01', -50)  →  Error: CHECK constraint failed: price > 0
```
---
### 🔹 Common Data Types
| Type | Use | Notes |
| INT / BIGINT | Whole numbers, ids | BIGINT for very large ids |
| DECIMAL(10, 2) / NUMERIC | Money | Exact; avoid FLOAT for money |
| FLOAT / REAL | Measurements | Approximate |
| VARCHAR(n) / TEXT | Strings | |
| DATE, TIMESTAMP | Dates and times | Store in UTC |
| BOOLEAN | True/false | |
| JSON / JSONB | Semi-structured data | PostgreSQL JSONB is indexable |
---
### 🔹 INSERT ⭐
```sql
INSERT INTO customers (id, name, city, signup_date) VALUES (6, 'Kavya', 'Chennai', '2024-06-01');
INSERT INTO customers (id, name, city) VALUES (7, 'Neha', 'Pune'), (8, 'Rohit', 'Delhi');
SELECT * FROM customers WHERE id >= 6;
-- id | name  | city    | signup_date
-- ---+-------+---------+------------
-- 6  | Kavya | Chennai | 2024-06-01
-- 7  | Neha  | Pune    | NULL
-- 8  | Rohit | Delhi   | NULL
```
```sql
-- copy rows from a query
CREATE TABLE big_orders AS SELECT * FROM orders WHERE amount >= 3000;
SELECT id, amount FROM big_orders;
-- id  | amount
-- ----+-------
-- 103 | 4000
-- 105 | 3000
```
---
### 🔹 UPDATE ⭐
```sql
UPDATE employees SET salary = salary * 1.10 WHERE dept_id = 2;
SELECT name, salary FROM employees WHERE dept_id = 2;
-- name  | salary
-- ------+-------
-- Meena | 77000
-- Arjun | 71500
```
- ⚠️ UPDATE without WHERE changes every row; run the WHERE as a SELECT first, and use a transaction
---
### 🔹 DELETE
```sql
DELETE FROM orders WHERE status = 'cancelled';
SELECT COUNT(*) AS remaining FROM orders;
-- remaining
-- ---------
-- 8
```
---
### 🔹 DELETE vs TRUNCATE vs DROP ⭐
| | DELETE | TRUNCATE | DROP |
| Type | DML | DDL | DDL |
| Removes | Selected rows (WHERE) | All rows | The whole table (data + structure) |
| WHERE clause | ✅ | ❌ | ❌ |
| Speed | Slower (row by row, logged) | Fast | Fast |
| Rollback | ✅ in a transaction | Depends on DB (yes in PostgreSQL / SQL Server) | Depends on DB |
| Triggers fire | ✅ | ❌ | ❌ |
| Resets auto-increment | ❌ | ✅ (usually) | Table is gone |
---
### 🔹 ALTER TABLE
```sql
ALTER TABLE employees ADD COLUMN phone TEXT;
ALTER TABLE employees RENAME COLUMN phone TO mobile;
SELECT name, mobile FROM employees LIMIT 2;
-- name  | mobile
-- ------+-------
-- Ravi  | NULL
-- Anita | NULL
```
---
### 🔹 UPSERT (Insert or Update)
```sql
CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER);
INSERT INTO stock VALUES ('SH-01', 10);
INSERT INTO stock VALUES ('SH-01', 5)
  ON CONFLICT (sku) DO UPDATE SET qty = qty + excluded.qty;
SELECT * FROM stock;
-- sku   | qty
-- ------+----
-- SH-01 | 15
```
- PostgreSQL / SQLite: ON CONFLICT ... DO UPDATE; MySQL: ON DUPLICATE KEY UPDATE; SQL Server: MERGE
---
### 🔹 Views
> A view is a saved query that behaves like a virtual table. It simplifies complex queries and can hide columns for security. A materialized view stores the result physically and must be refreshed.
```sql
CREATE VIEW dept_payroll AS
SELECT d.name AS department, COUNT(e.id) AS headcount, COALESCE(SUM(e.salary), 0) AS payroll
FROM departments d LEFT JOIN employees e ON e.dept_id = d.id
GROUP BY d.name;
SELECT * FROM dept_payroll ORDER BY payroll DESC;
-- department  | headcount | payroll
-- ------------+-----------+--------
-- Engineering | 4         | 408000
-- Sales       | 2         | 135000
-- HR          | 1         | 60000
-- Marketing   | 0         | 0
```
---
### 🎯 Interview Questions
- Difference between DELETE, TRUNCATE and DROP? ⭐ → DELETE removes chosen rows (WHERE, logged, can roll back); TRUNCATE quickly removes all rows and keeps the table; DROP removes the table itself.
- What constraints exist in SQL? ⭐ → PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT.
- What is a view? → A stored query used like a virtual table; it doesn't store data (unless materialized).
- Difference between a view and a materialized view? → A view runs its query each time; a materialized view stores the result and must be refreshed.
- What happens if you run UPDATE without WHERE? → Every row is updated. Always check with SELECT first and use transactions.
- Why use DECIMAL instead of FLOAT for money? → DECIMAL is exact; FLOAT is approximate and causes rounding errors.
- What is an UPSERT? → Insert a row, or update it if the key already exists (ON CONFLICT / ON DUPLICATE KEY / MERGE).
### ✍️ Practice Task
- Create an order_items table with a composite primary key and foreign keys to orders and products.
