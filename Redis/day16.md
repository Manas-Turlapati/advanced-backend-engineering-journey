# PulseTracker – PostgreSQL + Redis Integration

## 📌 Overview

PulseTracker is a backend project focused on understanding database performance optimization using PostgreSQL and Redis.

The project explores Redis caching, cache invalidation, pagination, filtering, sorting, and cache hit/miss tracking.

## ✅ Today's Progress (December 18, 2026)

### 1. Pagination
- Implemented pagination using PostgreSQL `LIMIT` and `OFFSET`.
- Used query parameters such as `page` and `limit`.
- Calculated offsets dynamically.

### 2. Filtering
- Implemented filtering using query parameters.
- Added category-based filtering.
- Added minimum and maximum price filtering.

### 3. Sorting
- Implemented sorting using `ASC` and `DESC`.
- Added sorting based on selected columns.

### 4. Redis Caching for Paginated Queries
- Integrated Redis caching with PostgreSQL GET APIs.
- Created cache keys based on pagination parameters.
- Stored query results as JSON strings in Redis.
- Implemented cache retrieval to avoid repeated database queries.

### 5. Cache Invalidation
Implemented cache invalidation after database modifications:

- INSERT
- UPDATE
- DELETE

### 6. Cache Hit and Miss Tracking
- Implemented cache hit and cache miss counters.
- Tracked requests served from Redis and PostgreSQL.
- Understood how deleting a Redis key causes a cache miss.
- Observed how subsequent requests are served from Redis.

### 7. Understanding Cache Stampede
Learned about cache stampede (thundering herd).

- Understood why multiple concurrent requests can experience cache misses.
- Explored how simultaneous requests can execute the same PostgreSQL query.
- Learned why cache locking can prevent repeated database queries during cache population.

## 📸 Screenshots

### 1. Initial PostgreSQL Request and Redis Cache Population

<img width="1916" height="1078" alt="Screenshot 2026-12-18 215532" src="https://github.com/user-attachments/assets/e5d6d361-d4c2-489b-a05e-f3164eb29535" />


*First request: 127 ms. Data retrieved from PostgreSQL and cached in Redis.*

### 2. Redis Cache Hit

<!-- INSERT SCREENSHOT 2 HERE -->

<img width="1911" height="1072" alt="Screenshot 2026-12-18 215544" src="https://github.com/user-attachments/assets/d65a61e3-9226-4510-8457-5b5a9b807fb6" />


## 🛠️ Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Redis
- JavaScript

## 🎯 Project Objective

Understand how PostgreSQL and Redis work together, implement efficient caching strategies, and explore techniques for improving backend performance and handling concurrent requests.

## 🚀 Next Steps

- [ ] Implement cache stampede prevention using Redis locks.
- [ ] Verify cache hit/miss behaviour under concurrent requests.
- [ ] Complete remaining cache optimization concepts.
