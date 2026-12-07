# PostgreSQL Fundamentals

## What I Learned

- What PostgreSQL is and why it is used.
- Difference between databases, schemas and tables.
- Creating databases and schemas.
- Creating tables and understanding their structure.
- Connecting to PostgreSQL using the `psql` terminal.
- Exploring database objects using PostgreSQL commands.

## Commands Practiced

```sql
CREATE DATABASE company_db;
CREATE SCHEMA myschema;

CREATE TABLE myschema.employees (
    id INTEGER,
    name VARCHAR(100)
);
```

### Useful psql Commands

- `\l` — List databases
- `\c` — Connect to a database
- `\dn` — List schemas
- `\dt` — List tables
- `\d table_name` — Describe a table
- `\q` — Exit psql

**Key takeaway:** Understood PostgreSQL's database structure and how to interact with it using the command line.
