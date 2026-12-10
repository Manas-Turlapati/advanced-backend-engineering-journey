# Constraints and Relationships

## What I Learned

### Constraints

- `PRIMARY KEY` — Uniquely identifies each row.
- `FOREIGN KEY` — Establishes relationships between tables.
- `UNIQUE` — Prevents duplicate values.
- `NOT NULL` — Prevents NULL values.
- `CHECK` — Enforces conditions on values.
- `DEFAULT` — Provides a default value.

### Relationships

- One-to-One relationship.
- One-to-Many relationship.
- Many-to-Many relationship.
- Junction tables.
- `ON DELETE CASCADE`.

## Practical Example

```sql
CREATE TABLE myschema.departments (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) UNIQUE
);

CREATE TABLE myschema.employees (
    id INTEGER PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department_id INTEGER,
    FOREIGN KEY (department_id)
        REFERENCES myschema.departments(id)
        ON DELETE CASCADE
);
```

**Key takeaway:** Learned how relational databases maintain data integrity using constraints and relationships.
