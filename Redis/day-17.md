
## 1. Redis Eviction Policies

Learned why Redis needs eviction policies when it reaches its configured memory limit.

### Important policies

| Policy | Description |
|---|---|
| `noeviction` | Rejects writes when memory limit is reached |
| `allkeys-lru` | Removes least recently used keys |
| `allkeys-lfu` | Removes least frequently used keys |
| `allkeys-random` | Removes random keys |
| `volatile-lru` | Removes least recently used keys with expiration |
| `volatile-lfu` | Removes least frequently used keys with expiration |
| `volatile-ttl` | Removes keys with the shortest remaining TTL |
| `volatile-random` | Removes random keys with expiration |

### Practical commands

```redis
CONFIG GET maxmemory
CONFIG GET maxmemory-policy

CONFIG SET maxmemory 100mb
CONFIG SET maxmemory-policy allkeys-lru

CONFIG SET maxmemory-policy allkeys-lfu

CONFIG SET maxmemory 0
CONFIG SET maxmemory-policy noeviction
```

**Key takeaway:** `maxmemory` controls the memory limit, while `maxmemory-policy` determines how Redis handles memory pressure.

## 2. Cache Stampede

Learned what cache stampede is and why it occurs.

Cache stampede happens when multiple concurrent requests attempt to retrieve the same data from the database because the corresponding cache entry has expired or is missing.

### Example

1. Multiple users request the same dashboard.
2. The Redis cache expires.
3. All requests receive cache misses.
4. Multiple requests independently query PostgreSQL.
5. Database load increases.

### Prevention techniques

- **Redis locking:** Allows one request to rebuild the cache while other requests wait.
- **TTL jitter:** Helps distribute expiration times across multiple keys.
- **Background refresh:** Refreshes cached data before expiration.

### Redis locking command

```redis
SET lock:expenses:101 unique_token NX EX 10
```

- `NX`: Creates the lock only if it doesn't exist.
- `EX 10`: Sets a 10-second expiration.
- Unique token: Identifies the lock owner.

**Key takeaway:** Locking is useful when multiple concurrent requests try to rebuild the same popular cache entry.

## 3. TTL Jitter

TTL jitter is a technique that adds random variation to cache expiration times.

### Problem

When thousands of keys have the same TTL, they may expire around the same time, resulting in a sudden increase in database requests.

### Solution

Distribute expiration times using random values.

| Key | Base TTL | Jitter | Final TTL |
|---|---:|---:|---:|
| user:101 | 60s | 5s | 65s |
| user:102 | 60s | 12s | 72s |
| user:103 | 60s | 20s | 80s |

### Node.js implementation

```javascript
const baseTTL = 60;

const jitter = Math.floor(Math.random() * 30);

const finalTTL = baseTTL + jitter;

await redis.set(
    "user:101:dashboard",
    JSON.stringify(data),
    {
        EX: finalTTL
    }
);
```

**Key takeaway:** TTL jitter helps prevent synchronized expiration across multiple keys. It does not independently prevent a stampede on one popular key.

## 4. Redis Persistence

Learned why Redis persistence is required and how Redis can recover data after restarting.

Redis primarily stores data in RAM. Persistence allows Redis to save data to disk.

Redis provides two main persistence mechanisms.

### A. RDB – Redis Database

RDB periodically takes snapshots of the Redis dataset and saves them to disk.

- Saves snapshots at configured intervals.
- Stores snapshots in `dump.rdb`.
- Provides compact backup files.
- Changes made after the last snapshot may be lost if Redis crashes.

Example configuration:

```redis
save 900 1
save 300 10
save 60 10000
```

### B. AOF – Append Only File

AOF records write operations performed on Redis.

- Records operations such as SET and DEL.
- Replays recorded operations during recovery.
- Provides configurable durability.
- Can require more disk space and I/O.

### AOF fsync policies

| Policy | Description |
|---|---|
| `always` | Synchronizes after every write |
| `everysec` | Synchronizes approximately every second |
| `no` | Leaves synchronization timing to the operating system |

### Important commands

```redis
CONFIG GET save
CONFIG GET appendonly
CONFIG GET appendfsync

CONFIG SET appendonly yes
```

### RDB vs AOF

| Feature | RDB | AOF |
|---|---|---|
| Mechanism | Snapshots | Write-operation log |
| File | dump.rdb | appendonly.aof |
| Recovery | Loads snapshot | Replays operations |
| Main purpose | Backups | Durability |

Both RDB and AOF can be enabled together.

**Key takeaway:** RDB provides periodic snapshots, whereas AOF records write operations for recovery.

## 5. Final Learning Summary

By completing Level 6, covered the following production-oriented Redis concepts:

- Redis memory management and eviction policies.
- LRU and LFU eviction strategies.
- Cache stampede and its causes.
- Redis locking concepts.
- TTL jitter and synchronized cache expiration.
- Background cache refresh.
- Redis persistence.
- RDB snapshots.
- AOF logging.
- AOF fsync policies.

## 6. Redis Learning Roadmap – Completed

- [x] Redis Fundamentals
- [x] Redis Core Commands
- [x] Caching Concepts
- [x] Redis with Node.js
- [x] PostgreSQL + Redis Integration
- [x] Cache Performance and Production Essentials

### Topics deferred for later

- Redis Replication
- Redis Sentinel
- Redis Cluster

## Final Outcome

Completed the Redis backend learning roadmap, covering Redis fundamentals, caching strategies, database integration and essential production concepts.

**Project:** Pennywise – PostgreSQL + Redis Expense Tracker

**Next Goal:** Continue advancing backend engineering skills through practical projects and production-oriented development.
