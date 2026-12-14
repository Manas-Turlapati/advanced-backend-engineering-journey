## Day 13 — Redis with Node.js & Express

### 1. Installation and Setup

**Install Node.js dependencies**

```bash
npm init -y
npm install express cors redis dotenv postgres
```

**Install Docker Desktop**

https://www.docker.com/products/docker-desktop/

**Download Redis Docker image**

```bash
docker pull redis
```

**Create and run Redis container**

```bash
docker run -d --name redis-server -p 6379:6379 redis
```

**Check running containers**

```bash
docker ps
```

**Access Redis CLI**

```bash
docker exec -it redis-server redis-cli
```

**Test Redis**

```redis
PING
```

Expected output:

```text
PONG
```

### 2. Useful Docker Commands

| Purpose | Command |
|---|---|
| Start Redis | `docker start redis-server` |
| Stop Redis | `docker stop redis-server` |
| Restart Redis | `docker restart redis-server` |
| Check containers | `docker ps` |
| View all containers | `docker ps -a` |
| View Redis logs | `docker logs redis-server` |
| Remove container | `docker rm -f redis-server` |

### 3. Redis Connection Configuration

```javascript
const redis = require("redis");

const client = redis.createClient({
    url: "redis://localhost:6379"
});

client.on("error", (err) => {
    console.error("Redis Error:", err);
});

async function connectRedis() {
    await client.connect();
    console.log("Redis connected!");
}

connectRedis();
```

### 4. Redis with Node.js

- Installed the official Redis Node.js client.
- Connected Node.js to Redis using `createClient()`.
- Established connections using `client.connect()`.
- Practiced asynchronous Redis operations using `async/await`.

### 5. Redis Operations

Practiced Redis operations using JavaScript:

- Strings: `set()`, `get()`
- Lists: `rPush()`, `lRange()`, `lIndex()`
- Hashes: `hSet()`, `hGet()`, `hGetAll()`
- Sets: `sAdd()`, `sMembers()`, `sIsMember()`, `sRem()`
- Sorted Sets: `zAdd()`, `zRange()`, `zRangeWithScores()`, `zScore()`
- Additional operations: `del()`, `exists()`, `expire()`, `ttl()`

### 6. Redis with Express

- Integrated Redis with Express applications.
- Created POST APIs to store data in Redis.
- Created GET APIs to retrieve data from Redis.
- Understood Redis and Express communication.

### 7. Caching Concepts

Learned the Cache-Aside Pattern:

1. Check whether requested data exists in Redis.
2. If there is a cache hit, return data from Redis.
3. If there is a cache miss, fetch data from PostgreSQL.
4. Store retrieved data in Redis.
5. Return the response to the client.

### 8. Cache Invalidation

- Understood stale cache data.
- Learned Delete-on-Write strategy.
- Invalidate Redis cache after successful database modifications.
- Repopulate Redis when the next GET request occurs.

### 9. Error Handling

- Learned Redis connection events.
- Understood Redis failure scenarios.
- Learned graceful degradation.
- Understood fallback to PostgreSQL when Redis is unavailable.

### Key Takeaways

- Redis acts as an in-memory caching layer.
- PostgreSQL remains the primary database.
- Cache hits reduce repeated database queries.
- Cache invalidation helps prevent stale data.
- Redis can improve backend response performance.

### Next: Level 5 — Practical Project

**Integrating Redis into Pennywise (PostgreSQL + Node.js + Express)**

Planned tasks:

- Connect Redis to the existing Pennywise backend.
- Cache GET Expenses APIs.
- Cache GET Categories APIs.
- Implement cache invalidation after POST, PUT and DELETE.
- Test cache hits and misses.
- Compare API performance with and without caching.

**Status:** Level 4 Completed ✅
