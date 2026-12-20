## SQL & Databases Introduction
SQL is how you talk to databases. Every developer, analyst and data scientist uses it, and it is asked in almost every data interview.
---
### 🔹 Database & DBMS
> A database is an organised collection of data stored so it can be easily accessed and updated. A DBMS (Database Management System) is the software that stores, secures and queries that data, such as MySQL, PostgreSQL, SQL Server, Oracle or SQLite.
---
### 🔹 SQL ⭐
> SQL (Structured Query Language) is the standard declarative language for creating, reading, updating and deleting data in relational databases. You describe what data you want; the database decides how to get it.
---
### 🔹 Relational Database (RDBMS) ⭐
> A relational database stores data in tables (relations) made of rows (records) and columns (fields). Tables are linked to each other through keys, and every column has a data type.
```text
employees                                 departments
+----+-------+---------+--------+         +----+-------------+
| id | name  | dept_id | salary |         | id | name        |
+----+-------+---------+--------+         +----+-------------+
| 1  | Ravi  | 1       | 120000 |  ───►   | 1  | Engineering |
| 4  | Meena | 2       | 70000  |         | 2  | Sales       |
+----+-------+---------+--------+         +----+-------------+
          dept_id is a FOREIGN KEY → departments.id
```
---
### 🔹 Keys ⭐
- Primary key → uniquely identifies each row; unique and NOT NULL; one per table (employees.id)
- Foreign key → a column that refers to the primary key of another table (employees.dept_id → departments.id); keeps data consistent
- Unique key → values must be unique but one NULL may be allowed (email)
- Composite key → a primary key made of two or more columns (order_id + product_id)
- Candidate key → any column set that could be the primary key; surrogate key → an artificial id (auto-increment) instead of a natural one
---
### 🔹 Types of SQL Commands ⭐
| Type | Purpose | Commands |
| DDL (Data Definition) | Define structure | CREATE, ALTER, DROP, TRUNCATE |
| DML (Data Manipulation) | Change data | INSERT, UPDATE, DELETE |
| DQL (Data Query) | Read data | SELECT |
| DCL (Data Control) | Permissions | GRANT, REVOKE |
| TCL (Transaction Control) | Transactions | COMMIT, ROLLBACK, SAVEPOINT |
---
### 🔹 The Sample Database Used in These Topics
> Every query on these pages was run on this small company database (SQLite), and the results shown are the real output.
```text
departments(id, name, location)
employees(id, name, dept_id, salary, manager_id, hire_date, email)
customers(id, name, city, signup_date)
orders(id, customer_id, amount, status, order_date)
```
```sql
SELECT * FROM departments;
-- id | name        | location
-- ---+-------------+----------
-- 1  | Engineering | Hyderabad
-- 2  | Sales       | Mumbai
-- 3  | HR          | Hyderabad
-- 4  | Marketing   | NULL
```
```sql
SELECT * FROM employees;
-- id | name   | dept_id | salary | manager_id | hire_date  | email
-- ---+--------+---------+--------+------------+------------+---------------
-- 1  | Ravi   | 1       | 120000 | NULL       | 2019-03-10 | ravi@pps.com
-- 2  | Anita  | 1       | 95000  | 1          | 2020-07-01 | anita@pps.com
-- 3  | Kiran  | 1       | 95000  | 1          | 2021-01-15 | kiran@pps.com
-- 4  | Meena  | 2       | 70000  | 1          | 2020-11-20 | meena@pps.com
-- 5  | Arjun  | 2       | 65000  | 4          | 2022-05-05 | NULL
-- 6  | Sita   | 3       | 60000  | 1          | 2018-09-30 | sita@pps.com
-- 7  | Vikram | NULL    | 50000  | 4          | 2023-02-14 | vikram@pps.com
-- 8  | Divya  | 1       | 98000  | 2          | 2023-08-01 | divya@pps.com
```
```sql
SELECT * FROM orders;
-- id  | customer_id | amount | status    | order_date
-- ----+-------------+--------+-----------+-----------
-- 101 | 1           | 2500   | delivered | 2024-06-01
-- 102 | 1           | 1200   | delivered | 2024-06-15
-- 103 | 2           | 4000   | cancelled | 2024-06-20
-- 104 | 3           | 800    | delivered | 2024-07-02
-- 105 | 1           | 3000   | pending   | 2024-07-10
-- 106 | 4           | 1500   | delivered | 2024-07-11
-- 107 | 2           | 2200   | delivered | 2024-08-05
-- 108 | 3           | 800    | delivered | 2024-08-05
-- 109 | 3           | 800    | delivered | 2024-08-05
```
- Vikram has no department (dept_id is NULL), Marketing has no employees, and Amit (customer 5) has no orders: perfect for practising joins and NULLs
---
### 🔹 SQL vs NoSQL
| | SQL (relational) | NoSQL |
| Structure | Tables with a fixed schema | Documents, key-value, graphs, wide columns |
| Examples | PostgreSQL, MySQL, SQL Server | MongoDB, Redis, Cassandra, DynamoDB |
| Relationships | Joins, foreign keys | Usually embedded or denormalized |
| Transactions | Strong ACID | Varies (often eventual consistency) |
| Best for | Structured, related data, reporting | Flexible or huge-scale data, caching |
---
### 🔹 SQL Syntax Basics
- Keywords are case-insensitive (SELECT = select); writing them in capitals is the convention
- Statements end with a semicolon
- Strings use single quotes: 'Hyderabad'
- Comments: -- single line, /* multi-line */
---
### 🎯 Interview Questions
- What is SQL? ⭐ → A declarative language for managing and querying data in relational databases.
- What is an RDBMS? → A database system that stores data in related tables with rows and columns, linked by keys (MySQL, PostgreSQL, SQL Server).
- Difference between primary key and foreign key? ⭐ → A primary key uniquely identifies rows in its table (unique, not null); a foreign key in another table references it to link the tables.
- Difference between primary key and unique key? → Both enforce uniqueness; a table has one primary key and it can't be NULL, while it can have several unique keys that may allow NULL.
- What are DDL, DML, DQL, DCL and TCL? ⭐ → Command groups: define structure (CREATE/ALTER/DROP), change data (INSERT/UPDATE/DELETE), query (SELECT), permissions (GRANT/REVOKE), transactions (COMMIT/ROLLBACK).
- Difference between SQL and NoSQL? → SQL databases use fixed-schema related tables with strong transactions; NoSQL databases use flexible models (documents, key-value) and scale horizontally more easily.
- What is a composite key? → A primary key made of more than one column.
### ✍️ Practice Task
- Install SQLite or use an online SQL editor, create the sample tables and run SELECT * on each.
