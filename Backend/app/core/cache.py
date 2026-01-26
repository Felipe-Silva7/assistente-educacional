"""
Simple in-memory caching with TTL support for performance optimization.
"""
from __future__ import annotations

import asyncio
import time
from functools import wraps
from typing import Any, Callable, Optional
from collections import OrderedDict


class TTLCache:
    """Thread-safe LRU cache with TTL (Time To Live) support."""
    
    def __init__(self, maxsize: int = 128, ttl: int = 300):
        """
        Initialize cache.
        
        Args:
            maxsize: Maximum number of items to store
            ttl: Time to live in seconds (default 5 minutes)
        """
        self.maxsize = maxsize
        self.ttl = ttl
        self._cache: OrderedDict[str, tuple[Any, float]] = OrderedDict()
        self._lock = asyncio.Lock()
    
    async def get(self, key: str) -> Optional[Any]:
        """Get value from cache if not expired."""
        async with self._lock:
            if key not in self._cache:
                return None
            
            value, timestamp = self._cache[key]
            
            # Check if expired
            if time.time() - timestamp > self.ttl:
                del self._cache[key]
                return None
            
            # Move to end (LRU)
            self._cache.move_to_end(key)
            return value
    
    async def set(self, key: str, value: Any) -> None:
        """Set value in cache."""
        async with self._lock:
            # Remove oldest if at capacity
            if len(self._cache) >= self.maxsize and key not in self._cache:
                self._cache.popitem(last=False)
            
            self._cache[key] = (value, time.time())
            self._cache.move_to_end(key)
    
    async def invalidate(self, key: str) -> None:
        """Remove specific key from cache."""
        async with self._lock:
            self._cache.pop(key, None)
    
    async def invalidate_pattern(self, pattern: str) -> None:
        """Remove all keys matching pattern (simple prefix match)."""
        async with self._lock:
            keys_to_remove = [k for k in self._cache.keys() if k.startswith(pattern)]
            for key in keys_to_remove:
                del self._cache[key]
    
    async def clear(self) -> None:
        """Clear entire cache."""
        async with self._lock:
            self._cache.clear()


# Global cache instances
dashboard_cache = TTLCache(maxsize=100, ttl=300)  # 5 minutes
user_cache = TTLCache(maxsize=200, ttl=900)  # 15 minutes
entity_cache = TTLCache(maxsize=500, ttl=600)  # 10 minutes


def cached(
    cache: TTLCache,
    key_prefix: str = "",
    key_builder: Optional[Callable[..., str]] = None
):
    """
    Decorator for caching async function results.
    
    Args:
        cache: TTLCache instance to use
        key_prefix: Prefix for cache keys
        key_builder: Optional function to build cache key from args
    """
    def decorator(func: Callable) -> Callable:
        @wraps(func)
        async def wrapper(*args, **kwargs):
            # Build cache key
            if key_builder:
                cache_key = f"{key_prefix}:{key_builder(*args, **kwargs)}"
            else:
                # Default: use function name and stringified args
                args_str = "_".join(str(arg) for arg in args)
                kwargs_str = "_".join(f"{k}={v}" for k, v in sorted(kwargs.items()))
                cache_key = f"{key_prefix}:{func.__name__}:{args_str}:{kwargs_str}"
            
            # Try to get from cache
            cached_value = await cache.get(cache_key)
            if cached_value is not None:
                return cached_value
            
            # Execute function and cache result
            result = await func(*args, **kwargs)
            await cache.set(cache_key, result)
            return result
        
        return wrapper
    return decorator


async def invalidate_user_cache(user_id: str) -> None:
    """Invalidate all cache entries for a specific user."""
    await dashboard_cache.invalidate_pattern(f"user:{user_id}")
    await entity_cache.invalidate_pattern(f"user:{user_id}")


async def invalidate_entity_cache(entity_type: str, user_id: str) -> None:
    """Invalidate cache for specific entity type and user."""
    await entity_cache.invalidate_pattern(f"user:{user_id}:{entity_type}")
    # Also invalidate dashboard since it aggregates entities
    await dashboard_cache.invalidate_pattern(f"user:{user_id}")
