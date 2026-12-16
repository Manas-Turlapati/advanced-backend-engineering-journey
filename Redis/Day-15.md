# PulseTracker 🚀

A backend performance and analytics project built using **Node.js, Express.js, PostgreSQL, and Redis**.

The goal of PulseTracker is to understand how backend systems handle database operations, caching, API performance, and query optimization.

## 🛠️ Tech Stack

- **Node.js** – Backend runtime
- **Express.js** – REST API development
- **PostgreSQL** – Relational database
- **Redis** – In-memory caching
- **Docker** – Running Redis
- **Autocannon** – API performance testing

## 📅 Day  — December 16, 2026

### Today's Progress

#### 1. PostgreSQL Integration
- Configured PostgreSQL for PulseTracker.
- Worked on the product database schema.
- Practiced inserting product records.
- Debugged PostgreSQL data type mismatch errors (`42804`).
- Investigated incorrect column/value ordering during INSERT operations.

#### 2. Redis Caching
- Continued implementing Redis caching for backend GET endpoints.
- Worked with Redis keys to store and retrieve cached API responses.
- Practiced JSON serialization and deserialization using `JSON.stringify()` and `JSON.parse()`.
- Explored cache invalidation after database modifications.

#### 3. API Development
- Continued working on product-related API routes.
- Worked on integrating PostgreSQL queries with Redis caching.
- Investigated errors occurring during database insertion and API execution.

#### 4. Performance Testing

Started comparing API response times with and without Redis caching.

| Test | Response Time |
|---|---:|
| Without caching | 142 ms |
| With Redis caching | 9 ms |

**Performance observation:**

Redis caching significantly reduced the observed response time in this test.

Approximate improvement: **93.66% lower response time.**

Calculation:

\[
\frac{142-9}{142}\times100=93.66\%
\]

*Note: These are observed response times from the test, not a complete benchmark under controlled load.*

## ⚠️ Challenges Faced

- PostgreSQL error `42804` caused by incompatible data types.
- Incorrect mapping between INSERT columns and supplied values.
- Debugging database insertion failures.
- Ensuring Redis cache data stays synchronized with PostgreSQL.
- Incomplete implementation of the remaining API endpoints.

## 📌 Pending Tasks

- [ ] Fix product INSERT operations.
- [ ] Complete product CRUD APIs.
- [ ] Implement caching for individual product retrieval using ID-based cache keys.
- [ ] Implement cache invalidation for UPDATE and DELETE.
- [ ] Complete analytics API endpoints.
- [ ] Implement pagination and filtering.
- [ ] Perform Autocannon load testing.
- [ ] Compare PostgreSQL-only and PostgreSQL + Redis performance.
- [ ] Document benchmark results.

## 🎯 Today's Learning

1. Understood how Redis can reduce repeated PostgreSQL database queries.
2. Practiced storing API response data in Redis.
3. Understood the importance of cache invalidation.
4. Investigated PostgreSQL data type mismatch errors.
5. Started measuring the performance difference between cached and uncached API requests.

## 🚀 Next Goal

Complete the remaining product APIs, implement proper cache invalidation, and conduct performance tests using Autocannon to understand how Redis affects backend performance under different workloads.
