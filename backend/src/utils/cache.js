class CacheManager {
  constructor() {
    this.memoryCache = new Map();
    console.log('✅ Using in-memory cache (Redis removed)');
  }

  async get(key) {
    return this.memoryCache.get(key) || null;
  }

  async set(key, value, ttl = 300) {
    this.memoryCache.set(key, value);
    
    // Simple TTL for memory cache
    if (ttl > 0) {
      setTimeout(() => {
        this.memoryCache.delete(key);
      }, ttl * 1000);
    }
  }

  async del(key) {
    this.memoryCache.delete(key);
  }

  async close() {
    this.memoryCache.clear();
  }
}

module.exports = new CacheManager();