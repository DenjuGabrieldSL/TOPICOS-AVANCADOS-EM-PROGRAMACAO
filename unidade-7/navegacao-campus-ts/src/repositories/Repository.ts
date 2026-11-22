export interface Repository<ID, T> {
  save(id: ID, entity: T): void;
  findById(id: ID): T | undefined;
  delete(id: ID): boolean;
  findAll(): T[];
}
