# PostgreSQL Level 7 – Backend Database Concepts

## Overview

This level focuses on using PostgreSQL with Node.js for backend development. I learned how to write secure database queries, manage connections, retrieve related data, handle errors, and work with transactions.

## Topics Completed

### 1. Parameterized Queries & SQL Injection
- Learned how parameterized queries work in Postgres.js.
- Understood how SQL Injection attacks happen.
- Compared vulnerable queries with secure queries.
- Learned why user input should never be directly concatenated into SQL statements.

### 2. CRUD Operations with Express
- Learned how to perform Create, Read, Update, and Delete operations.
- Connected Express routes with PostgreSQL.
- Worked with database queries inside API endpoints.

### 3. Connection Pooling
- Understood what database connections are.
- Learned how connection pooling works.
- Used the `max` option in Postgres.js.
- Understood how connections are reused instead of creating a new connection for every query.

### 4. JOINs in Node.js
- Learned how to combine data from multiple tables.
- Practiced INNER JOIN and LEFT JOIN.
- Used JOIN queries inside Node.js with Postgres.js.

### 5. N+1 Query Problem
- Understood why executing queries inside loops can reduce performance.
- Learned how the number of database queries increases with the number of records.
- Learned how JOINs can reduce unnecessary database queries.

### 6. Transactions in Node.js
- Learned how to use transactions with `sql.begin()`.
- Understood COMMIT and ROLLBACK.
- Learned how transactions ensure multiple operations succeed or fail together.
- Explored SAVEPOINT using nested transactions.

### 7. Error Handling
- Learned how to use `try...catch`.
- Handled database errors in Node.js.
- Used appropriate HTTP status codes when handling errors in Express.

### 8. Environment Variables
- Learned why sensitive information should not be hardcoded.
- Used the `dotenv` package.
- Accessed environment variables using `process.env`.
- Used `.gitignore` to prevent `.env` and `node_modules` from being uploaded to GitHub.

## Technologies Used

- PostgreSQL
- Node.js
- Express.js
- Postgres.js
- dotenv
- JavaScript

## SQL Injection Demonstration

I also performed a practical SQL Injection demonstration to understand the difference between vulnerable and secure queries.

See [SQL Injection Demonstration](./SQL_INJECTION_DEMO.md) for the code examples and screenshots.

## Key Learnings

- Writing secure SQL queries.
- Connecting PostgreSQL with Node.js.
- Managing database connections efficiently.
- Retrieving related data using JOINs.
- Understanding database performance issues.
- Maintaining data consistency with transactions.
- Handling database errors.
- Protecting sensitive configuration using environment variables.

## Conclusion

Completed PostgreSQL Level 7, covering important PostgreSQL concepts and their practical usage in backend development with Node.js.

This level helped me understand how PostgreSQL fits into real-world backend applications.
