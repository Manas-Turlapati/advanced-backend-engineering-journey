# SQL Injection Demonstration

## Overview
This project demonstrates SQL Injection using PostgreSQL and Node.js. It shows the difference between an unsafe SQL query and a secure parameterized query.

## 1. Without SQL Injection (Safe Approach)

```js
const result = await sql`
    SELECT *
    FROM userschema.user
    WHERE username = ${username};
`;
```

**Key Points:**
- Uses parameterized queries.
- User input is treated as data, not SQL code.
- Prevents SQL Injection attacks.
- Recommended approach for database queries.

### Screenshot

<img width="1916" height="1078" alt="Screenshot 2026-12-09 152153" src="https://github.com/user-attachments/assets/54e53f19-0622-4673-8468-b046ff20c03f" />


<img width="1916" height="1078" alt="Screenshot 2026-12-09 152206" src="https://github.com/user-attachments/assets/d1d56883-d8f7-42fe-9527-c011768167fb" />

sending the request from the frontend to the server


## 2. With SQL Injection (Vulnerable Approach)

```js
const result = await sql.unsafe(`
    SELECT *
    FROM userschema.user
    WHERE username = '${username}';
`);
```

**Key Points:**
- Directly inserts user input into an SQL query.
- Malicious input can modify the query's logic.
- Can expose records that the user shouldn't be able to access.
- Demonstrates why unsafe query construction should be avoided.

### Screenshot


<img width="1917" height="1076" alt="Screenshot 2026-12-09 152246" src="https://github.com/user-attachments/assets/b8de4964-4765-4d7a-9e76-f7ac17b345cb" />


<img width="1916" height="1078" alt="Screenshot 2026-12-09 152252" src="https://github.com/user-attachments/assets/9c1302c9-4e8a-4688-8399-bcca3f3cbac3" />

after sending the request from the frontend to the backend 


## 3. Conclusion

SQL Injection occurs when untrusted user input is incorporated into SQL code without proper protection.

Using parameterized queries with Postgres.js is a simple and effective way to prevent SQL Injection.

**Learning:** Always use parameterized queries instead of concatenating untrusted user input into SQL statements.

> Note: The vulnerable query is included strictly for educational demonstration. It should never be used in production applications.
