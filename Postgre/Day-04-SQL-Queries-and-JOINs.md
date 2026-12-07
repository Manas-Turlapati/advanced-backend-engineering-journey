# SQL Queries and JOINs

## What I Learned

### Data Retrieval

- `SELECT`
- `WHERE`
- `AND`, `OR`, `NOT`
- `ORDER BY`
- `LIMIT` and `OFFSET`
- `DISTINCT`

### Aggregate Functions

- `COUNT()`
- `SUM()`
- `AVG()`
- `MIN()`
- `MAX()`
- `GROUP BY`
- `HAVING`

### JOINs

- `INNER JOIN`
- `LEFT JOIN`
- `RIGHT JOIN`
- `FULL JOIN`

### Subqueries

- Subqueries
- `EXISTS`

### Data Modification

- `INSERT`
- `UPDATE`
- `DELETE`
- `RETURNING`

## Practical Example

```sql
SELECT e.name, d.name AS department
FROM myschema.employees e
INNER JOIN myschema.departments d
ON e.department_id = d.id;
```

**Key takeaway:** Learned how to retrieve, filter, aggregate, combine and modify relational data using SQL.
