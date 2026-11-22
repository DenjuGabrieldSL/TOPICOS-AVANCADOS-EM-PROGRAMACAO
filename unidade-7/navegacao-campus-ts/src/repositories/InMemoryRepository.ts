import { Repository } from "./Repository";

export class InMemoryRepository<ID, T> implements Repository<ID, T> {
  private readonly store = new Map<ID, T>();

  save(id: ID, entity: T): void {
    this.store.set(id, entity);
  }

  findById(id: ID): T | undefined {
    return this.store.get(id);
  }

  delete(id: ID): boolean {
    return this.store.delete(id);
  }

  findAll(): T[] {
    return Array.from(this.store.values());
  }
}
