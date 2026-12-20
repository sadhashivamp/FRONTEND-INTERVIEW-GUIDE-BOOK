## Top SQL Interview Questions
The SQL questions asked most for developer, data analyst and data engineer roles, with short answers.
---
### 🎯 Interview Questions
- What is SQL? ⭐ → A declarative language for creating, reading, updating and deleting data in relational databases.
- Difference between WHERE and HAVING? ⭐ → WHERE filters rows before grouping; HAVING filters groups after GROUP BY and can use aggregates.
- What are the types of joins? ⭐ → INNER, LEFT, RIGHT, FULL OUTER, CROSS and self joins.
- Difference between INNER JOIN and LEFT JOIN? ⭐ → INNER keeps only matching rows; LEFT keeps all left rows with NULLs where there is no match.
- Difference between DELETE, TRUNCATE and DROP? ⭐ → DELETE removes chosen rows (WHERE, can roll back); TRUNCATE removes all rows quickly and keeps the table; DROP removes the table.
- Difference between UNION and UNION ALL? ⭐ → UNION removes duplicates; UNION ALL keeps them and is faster.
- What is a primary key vs foreign key? ⭐ → A primary key uniquely identifies rows; a foreign key references another table's primary key to link them.
- What is normalization? ⭐ → Organizing tables to reduce redundancy and anomalies (1NF atomic values, 2NF no partial dependency, 3NF no transitive dependency).
- What are ACID properties? ⭐ → Atomicity, Consistency, Isolation, Durability.
- What is an index? Pros and cons? ⭐ → A structure (usually B-tree) for fast lookups; speeds up reads but uses storage and slows writes.
- Difference between clustered and non-clustered index? → Clustered sets physical row order (one per table); non-clustered is a separate pointer structure (many).
- What are window functions? ⭐ → Functions using OVER() that compute across related rows without collapsing them (ROW_NUMBER, RANK, SUM OVER, LAG).
- Difference between RANK, DENSE_RANK and ROW_NUMBER? → ROW_NUMBER unique; RANK ties share a rank with gaps; DENSE_RANK ties share a rank without gaps.
- How do you find the second highest salary? → MAX(salary) WHERE salary < (SELECT MAX(salary)), or DENSE_RANK = 2, or DISTINCT ... LIMIT 1 OFFSET 1.
- How do you find duplicate rows? → GROUP BY the identifying columns HAVING COUNT(*) > 1.
- What is a subquery vs a correlated subquery? → A subquery runs independently; a correlated one references the outer query and runs per row.
- What is a CTE? → A named temporary result defined with WITH, used for readability and recursion.
- What is a view? → A saved query that acts like a virtual table.
- What does NULL mean and how do you check for it? → Unknown/missing value; use IS NULL / IS NOT NULL, never = NULL.
- What does COALESCE do? → Returns the first non-NULL value.
- Difference between COUNT(*), COUNT(col) and COUNT(DISTINCT col)? → All rows; non-NULL values; unique non-NULL values.
- What is the order of execution of a SQL query? → FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.
- What is a self join? → Joining a table to itself, e.g. employees with their managers.
- Difference between IN and EXISTS? → IN compares to a list; EXISTS checks for any matching row and stops early. Prefer NOT EXISTS over NOT IN when NULLs are possible.
- What is a transaction? → A group of statements executed as one unit with COMMIT or ROLLBACK.
- What is a stored procedure? → A saved, reusable SQL program with parameters stored in the database.
- What is a trigger? → SQL that runs automatically on INSERT, UPDATE or DELETE events.
- Difference between CHAR and VARCHAR? → CHAR is fixed length (padded); VARCHAR is variable length.
- How do you optimize a slow query? → Check EXPLAIN, add proper indexes, select only needed columns, filter early, avoid functions on indexed columns, rewrite correlated subqueries, and paginate with keyset.
- What is denormalization? → Adding redundancy to speed up reads, common in data warehouses.
- What is the difference between OLTP and OLAP? → OLTP handles many small transactions (apps, normalized); OLAP handles analytical queries over large data (warehouses, denormalized, star schema).
- What is a star schema? → A warehouse design with a central fact table (events/measures) linked to dimension tables (date, customer, product).
- Difference between SQL and NoSQL databases? → SQL: tables, fixed schema, joins, strong ACID. NoSQL: flexible models (documents, key-value), horizontal scaling, often eventual consistency.
- What is a deadlock? → Two transactions waiting on each other's locks; the database aborts one.
### ✍️ Practice Task
- Answer each question out loud, and write a query on the sample database for every starred one.
