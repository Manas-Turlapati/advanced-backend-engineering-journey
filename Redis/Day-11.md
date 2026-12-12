# Day 11 – Redis Fundamentals & Core Commands

## Overview

Started learning Redis as part of backend development. Covered Redis fundamentals, its data types, and commonly used Redis commands.

## Topics Covered

### 1. Redis Fundamentals
- What is Redis?
- Why Redis is used in backend development.
- Redis vs PostgreSQL.
- Understanding in-memory data storage.
- How caching improves application performance.

### 2. Redis Data Types & Commands

Learned the five major Redis data types and their commonly used commands.

**Strings**
- `set`, `get`, `mset`, `mget`
- `incr`, `decr`, `incrby`, `append`

**Lists**
- `lpush`, `rpush`, `lpop`, `rpop`
- `lrange`, `lindex`, `llen`

**Sets**
- `sadd`, `smembers`, `srem`
- `sismember`, `scard`
- `sinter`, `sunion`, `sdiff`

**Hashes**
- `hset`, `hget`, `hgetall`
- `hmget`, `hdel`, `hexists`, `hlen`

**Sorted Sets**
- `zadd`, `zrange`, `zrevrange`
- `zscore`, `zrank`, `zrem`, `zcard`, `zincrby`

### 3. General Redis Commands
- `del` – Delete keys.
- `exists` – Check whether keys exist.
- `type` – Identify a key's data type.
- `expire` – Set key expiration.
- `ttl` – Check remaining expiration time.
- `persist` – Remove expiration.
- `rename` – Rename keys.
- `scan` – Iterate through keys.

### 4. String vs Hash
- Understood the difference between storing complete JSON data using `set` and storing individual fields using `hset`.
- Learned when to use Redis Strings and Hashes.

### 5. Redis Command Execution
- Understood where Redis commands are executed using `redis-cli`.
- Learned how Node.js applications communicate with Redis.
- Understood the difference between PostgreSQL and Redis.

## Learning Outcome

- Understood Redis fundamentals and its role in backend caching.
- Learned the five major Redis data types.
- Practised commonly used Redis commands with examples.
- Understood Redis key-value storage and expiration.
- Learned how Redis differs from PostgreSQL.

## Next Steps

- Learn cache hit and cache miss.
- Understand the cache-aside pattern.
- Learn cache invalidation.
- Understand TTL and expiration strategies.
- Later integrate Redis with the existing Pennywise Express + PostgreSQL backend.

**Status:** Redis fundamentals and core commands completed.
