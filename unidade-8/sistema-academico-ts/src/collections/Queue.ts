export class Queue<T> {
  private items: Map<number, T> = new Map();
  private frontIndex = 0;
  private rearIndex = 0;

  enqueue(item: T): void {
    this.items.set(this.rearIndex, item);
    this.rearIndex++;
  }

  dequeue(): T | undefined {
    if (this.isEmpty()) {
      return undefined;
    }

    const item = this.items.get(this.frontIndex);
    this.items.delete(this.frontIndex);
    this.frontIndex++;

    if (this.isEmpty()) {
      this.frontIndex = 0;
      this.rearIndex = 0;
    }

    return item;
  }

  front(): T | undefined {
    return this.items.get(this.frontIndex);
  }

  isEmpty(): boolean {
    return this.frontIndex === this.rearIndex;
  }

  get size(): number {
    return this.rearIndex - this.frontIndex;
  }
}
