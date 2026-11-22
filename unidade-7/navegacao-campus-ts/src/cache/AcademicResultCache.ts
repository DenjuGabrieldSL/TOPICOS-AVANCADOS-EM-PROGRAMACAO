export interface CacheMetrics {
  hits: number;
  misses: number;
  entries: number;
}

export class AcademicResultCache<K, V> {
  private readonly entries = new Map<K, V>();
  private hitsCount = 0;
  private missesCount = 0;
  private sourceQueriesCount = 0;

  get(key: K, loader?: (key: K) => V): V | undefined {
    if (this.entries.has(key)) {
      this.hitsCount += 1;
      return this.entries.get(key);
    }

    this.missesCount += 1;
    if (!loader) {
      return undefined;
    }

    this.sourceQueriesCount += 1;
    const value = loader(key);
    this.entries.set(key, value);
    return value;
  }

  set(key: K, value: V): void {
    this.entries.set(key, value);
  }

  has(key: K): boolean {
    return this.entries.has(key);
  }

  invalidate(key: K): boolean {
    return this.entries.delete(key);
  }

  clear(): void {
    this.entries.clear();
  }

  getSourceQueriesCount(): number {
    return this.sourceQueriesCount;
  }

  getMetrics(): CacheMetrics {
    return {
      hits: this.hitsCount,
      misses: this.missesCount,
      entries: this.entries.size,
    };
  }
}
