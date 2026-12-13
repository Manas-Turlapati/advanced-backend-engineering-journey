# Day 12 – Redis Caching Concepts & Docker Setup

## Overview
Today I completed Redis caching concepts and started setting up Redis for Node.js backend development using Docker.

## Topics Covered

### 1. Cache Hit vs Cache Miss
- **Cache Hit:** Requested data is available in Redis.
- **Cache Miss:** Requested data is not available in Redis, so the application fetches it from PostgreSQL and stores it in Redis.

### 2. Cache-Aside Pattern
- Application checks Redis before querying the primary database.
- If data exists in Redis, it is returned directly.
- If data is missing, PostgreSQL is queried and the result is cached in Redis.

### 3. Cache Invalidation
- Removing outdated cached data when the corresponding database data changes.
- Helps prevent the application from serving stale data.
- In Pennywise, expense-related cache should be invalidated after creating, updating, or deleting expenses.

### 4. TTL (Time To Live)
- TTL determines how long a Redis key remains available.
- Redis automatically deletes a key after its expiration time.
- Practised `expire`, `ttl`, and `persist`.
- Learned to set expiration directly using `set` with the `ex` option.

Example:
```redis
set user:101:dashboard '{"totalExpenses":5000}' ex 300
```

### 5. Docker Setup for Redis
- Installed Docker Desktop on Windows.
- Learned that Docker Desktop uses WSL 2.
- Downloaded and ran the Redis Docker image.
- Created and started a Redis container named `redis-server`.
- Exposed Redis on port `6379`.
- Connected to Redis CLI using:

```bash
docker exec -it redis-server redis-cli
```

- Verified the Redis server using:

```redis
ping
```

Expected response:
```text
PONG
```

### 6. Docker Commands Practised

```bash
docker ps
docker ps -a
docker start redis-server
docker stop redis-server
docker update --restart unless-stopped redis-server
```

## Learning Outcome
- Completed Redis caching concepts.
- Understood cache hits, misses, cache invalidation, and TTL.
- Successfully installed and ran Redis through Docker.
- Verified Redis server connectivity using Redis CLI.
- Understood how Docker manages the Redis container.

## Next Steps
- Install the Redis npm package in the Pennywise backend.
- Create a Redis connection using Node.js.
- Perform Redis operations through JavaScript.
- Integrate Redis with Express.
- Implement caching in the Pennywise project.

**Status:** Level 3 completed. Level 4 – Redis with Node.js started.
