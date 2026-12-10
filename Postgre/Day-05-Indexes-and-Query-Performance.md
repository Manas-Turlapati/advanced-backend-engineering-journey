# Indexes and Query Performance

## What I Learned

- What database indexes are and why they are useful.
- How B-tree indexes work conceptually.
- Creating indexes using `CREATE INDEX`.
- Removing indexes using `DROP INDEX`.
- Unique indexes.
- Composite indexes and column ordering.
- When to create indexes.
- Disadvantages of indexes.
- Understanding `EXPLAIN`.
- Understanding `EXPLAIN ANALYZE`.

## Commands Practiced

```sql
CREATE INDEX employees_department_idx
ON myschema.employees(department_id);

DROP INDEX myschema.employees_department_idx;
```

## EXPLAIN

Shows the query execution plan estimated by PostgreSQL.

```sql
EXPLAIN
SELECT *
FROM myschema.employees
WHERE id = 60;
```

## EXPLAIN ANALYZE

Executes the query and provides actual execution statistics.

```sql
EXPLAIN ANALYZE
SELECT *
FROM myschema.employees
WHERE id = 60;
```

## Important Concepts

- Sequential Scan vs Index Scan.
- Primary keys automatically create indexes.
- Foreign key columns are not automatically indexed.
- Composite index column order matters.
- Indexes improve read performance but add storage and write overhead.
- PostgreSQL's query planner decides whether an index is beneficial.

**Key takeaway:** Learned how PostgreSQL indexes improve query performance and how to inspect query execution plans.
