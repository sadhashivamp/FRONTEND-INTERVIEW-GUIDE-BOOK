## Indexes, Normalization & Transactions
How databases stay fast (indexes), clean (normalization) and correct (transactions and ACID). These are the theory questions in every SQL interview.
---
### 🔹 Index ⭐
> An index is a separate data structure (usually a B-tree) that lets the database find rows by a column's value without scanning the whole table, like the index at the back of a book. It speeds up reads (WHERE, JOIN, ORDER BY) but uses space and slows down writes.
```sql
CREATE INDEX idx_orders_customer ON orders(customer_id);
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1;
-- id | parent | notused | detail
-- ---+--------+---------+--------------------------------------------------------------
-- 3  | 0      | 61      | SEARCH orders USING INDEX idx_orders_customer (customer_id=?)
```
```sql
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE amount > 1000;
-- id | parent | notused | detail
-- ---+--------+---------+------------
-- 2  | 0      | 216     | SCAN orders
```
- SEARCH ... USING INDEX means the index is used; SCAN means the whole table is read
- Use EXPLAIN (PostgreSQL / MySQL) or EXPLAIN ANALYZE to see the real plan
---
### 🔹 Types of Indexes
- Clustered → decides the physical order of rows; one per table (usually the primary key in SQL Server / MySQL InnoDB)
- Non-clustered (secondary) → separate structure pointing to rows; many per table
- Unique → also enforces uniqueness
- Composite → on several columns (customer_id, order_date); follows the leftmost-prefix rule
- Covering → contains all columns a query needs, so the table isn't touched
---
### 🔹 When Indexes Don't Help
- Small tables (a scan is cheap)
- Low-selectivity columns (status with 3 values, boolean flags)
- Functions on the column: WHERE UPPER(name) = 'RAVI' (unless you index the expression)
- Leading wildcards: LIKE '%kumar'
- Composite index used without its first column
- Too many indexes slow down INSERT/UPDATE/DELETE
---
### 🔹 Query Optimization Checklist ⭐
1. Look at the execution plan (EXPLAIN) first
2. Select only needed columns, not *
3. Index columns used in WHERE, JOIN and ORDER BY
4. Filter early and avoid functions on indexed columns
5. Prefer EXISTS / JOIN over correlated subqueries on big tables
6. Use UNION ALL instead of UNION when duplicates are impossible
7. Paginate with keyset (WHERE id > last_id LIMIT 50) instead of huge OFFSETs
8. Avoid N+1 queries from application code; fetch in one query
---
### 🔹 Normalization ⭐
> Normalization organizes tables to reduce duplicate data and update anomalies by splitting data into related tables. Each normal form adds a rule.
| Normal form | Rule | Fix |
| 1NF | Atomic values, no repeating groups | One value per cell, one row per item |
| 2NF | 1NF + no partial dependency on part of a composite key | Move those columns to their own table |
| 3NF | 2NF + no transitive dependency (non-key → non-key) | Move dependent columns out |
| BCNF | Every determinant is a candidate key | Stricter 3NF |
```text
❌ Unnormalized orders
order_id | customer | customer_city | products
101      | Chinna   | Hyderabad     | Shoes, Watch      ← not atomic, city repeated per order

✅ Normalized (3NF)
customers(id, name, city)
orders(id, customer_id, order_date)
order_items(order_id, product_id, qty)
products(id, name, price)
```
---
### 🔹 Denormalization
> Denormalization intentionally adds redundancy (pre-joined or summary tables) to make reads faster, common in reporting and data warehouses (star schema with fact and dimension tables). The trade-off is extra storage and keeping copies in sync.
---
### 🔹 Transactions & ACID ⭐
> A transaction is a group of SQL statements that succeed or fail as one unit. ACID describes its guarantees.
- Atomicity → all or nothing: if one step fails, everything rolls back
- Consistency → the data moves from one valid state to another (constraints hold)
- Isolation → concurrent transactions don't see each other's half-done work
- Durability → once committed, changes survive crashes
```sql
CREATE TABLE accounts (id INTEGER PRIMARY KEY, owner TEXT, balance INTEGER CHECK (balance >= 0));
INSERT INTO accounts VALUES (1, 'Chinna', 5000), (2, 'Priya', 1000);
BEGIN;
UPDATE accounts SET balance = balance - 2000 WHERE id = 1;
UPDATE accounts SET balance = balance + 2000 WHERE id = 2;
COMMIT;
SELECT * FROM accounts;
-- id | owner  | balance
-- ---+--------+--------
-- 1  | Chinna | 3000
-- 2  | Priya  | 3000
```
- If the second UPDATE failed, ROLLBACK would undo the first, so money is never lost
---
### 🔹 Isolation Levels & Problems
| Problem | Meaning |
| Dirty read | Reading another transaction's uncommitted data |
| Non-repeatable read | Same row read twice gives different values |
| Phantom read | Same query returns new rows the second time |
| Level | Prevents |
| READ UNCOMMITTED | Nothing |
| READ COMMITTED (PostgreSQL default) | Dirty reads |
| REPEATABLE READ (MySQL default) | Dirty + non-repeatable reads |
| SERIALIZABLE | All three (slowest) |
---
### 🔹 Other Database Objects
- Stored procedure → saved SQL program with parameters, run with CALL/EXEC
- Function → returns a value and can be used inside queries
- Trigger → SQL that runs automatically on INSERT/UPDATE/DELETE (audit logs)
- Sequence / auto-increment → generates ids
---
### 🎯 Interview Questions
- What is an index and how does it work? ⭐ → A B-tree (or hash) structure that maps column values to row locations, so lookups avoid full table scans. Faster reads, slower writes, extra storage.
- Difference between clustered and non-clustered indexes? ⭐ → A clustered index defines the table's physical row order (one per table); non-clustered indexes are separate structures pointing to rows (many allowed).
- What is normalization? Explain 1NF, 2NF, 3NF. ⭐ → Organizing tables to remove redundancy: 1NF atomic values; 2NF no partial dependency on a composite key; 3NF no transitive dependency between non-key columns.
- What is denormalization and when is it used? → Adding redundancy for faster reads, e.g. reporting tables and data warehouses.
- What are ACID properties? ⭐ → Atomicity, Consistency, Isolation, Durability: the guarantees of a reliable transaction.
- What is a transaction? → A unit of work that is committed fully or rolled back fully (BEGIN, COMMIT, ROLLBACK).
- How do you optimize a slow query? → Read the execution plan, add or fix indexes, select fewer columns, filter early, rewrite subqueries, avoid functions on indexed columns, and paginate properly.
- What is a deadlock? → Two transactions each waiting for a lock the other holds; the database aborts one. Prevent by accessing tables in the same order and keeping transactions short.
- Stored procedure vs function? → A procedure performs actions and is called on its own; a function returns a value and can be used in a query.
### ✍️ Practice Task
- Normalize a single "sales" spreadsheet (customer, city, product, price, qty) into 3NF tables.
