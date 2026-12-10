# PostgreSQL Data Types

## What I Learned

- Numeric types: `INTEGER`, `NUMERIC`.
- Text types: `VARCHAR`, `TEXT`.
- Boolean type: `BOOLEAN`.
- Date and time types: `DATE`, `TIMESTAMP`.
- JSON data storage using `JSON` and `JSONB`.
- Choosing appropriate data types based on application requirements.

## Practical Example

```sql
CREATE TABLE myschema.products (
    id INTEGER,
    name VARCHAR(100),
    price NUMERIC(10,2),
    available BOOLEAN,
    created_at TIMESTAMP,
    metadata JSONB
);
```

## JSON vs JSONB

- JSON stores the original JSON text representation.
- JSONB stores JSON in a decomposed binary format and is generally better for querying and indexing.

**Key takeaway:** Learned how to choose appropriate PostgreSQL data types for structured and semi-structured data.
