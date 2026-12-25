

# LinkLite — URL Shortener

## Day 1: Backend Development with PostgreSQL and Redis

### Project Overview

LinkLite is a URL shortener backend application built using Node.js, Express.js, PostgreSQL, and Redis.

The objective is to build a practical backend project while revising database operations, REST API development, caching, and cache invalidation.

### Tech Stack

- **Node.js** — JavaScript runtime
- **Express.js** — Backend framework
- **PostgreSQL** — Relational database
- **Redis** — In-memory caching
- **postgres.js** — PostgreSQL client
- **Node Redis** — Redis client

### Database Design

Created two PostgreSQL schemas:

- `userschema`
- `urlSchema`

The URL table stores:

- `id` — Unique URL identifier
- `user_id` — References the user
- `original_url` — Original URL
- `short_code` — Generated short URL identifier
- `clicks` — Number of redirects
- `created_at` — URL creation timestamp

### API Development

Implemented the following endpoints:

| Method | Endpoint | Functionality |
|---|---|---|
| GET | `/` | Retrieve all URLs |
| POST | `/` | Create a new URL |
| GET | `/:id` | Retrieve URLs associated with a user |
| PUT | `/:id` | Update an existing URL |
| DELETE | `/:id` | Delete a URL |
| GET | `/redirect/:shortCode` | Redirect to the original URL |

### Redis Integration

Implemented Redis caching using the **Cache-Aside Pattern**.

**1. Cache all URLs**
- Check Redis before querying PostgreSQL.
- On a cache miss, fetch URLs from PostgreSQL.
- Store the result in Redis with a TTL of 300 seconds.

**2. Cache user-specific URLs**
- Cache URL records using user-specific Redis keys.
- Retrieve cached data before querying PostgreSQL.
- Set a TTL of 300 seconds.

**3. Cache short-code lookups**
- Cache URL lookup results using short-code-based keys.
- Use Redis to avoid repeated database lookups during redirects.
- Set a TTL of 300 seconds.

### Cache Invalidation

Implemented cache invalidation after database mutations.

| Operation | Redis keys invalidated |
|---|---|
| Create URL | `allUrls`, `url${user_id}` |
| Update URL | `allUrls`, `url${user_id}`, `shortCode:${short_code}` |
| Delete URL | `allUrls`, `url${user_id}`, `shortCode:${short_code}` |

This ensures that subsequent requests don't continue using stale cached records.

### Key Concepts Practiced

- REST API implementation with Express.js
- PostgreSQL CRUD operations
- Foreign key relationships
- Redis key-value storage
- Cache-aside pattern
- TTL-based expiration
- Cache invalidation
- Database and cache coordination
- Async/await and error handling

### Pending Improvements

- Implement click tracking during redirects.
- Handle invalid or non-existent short codes.
- Test cache hits and cache misses.
- Test cache invalidation after CRUD operations.
- Perform end-to-end API testing.
- Dockerize the application.

### Today's Learning Outcome

Built the core backend structure of LinkLite and integrated PostgreSQL with Redis.

Practiced how a backend application can combine persistent relational storage with in-memory caching to reduce repeated database queries.

