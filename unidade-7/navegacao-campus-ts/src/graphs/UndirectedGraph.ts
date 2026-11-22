import { QueueContract } from "../collections/QueueContract";

export class UndirectedGraph<T> {
  private readonly adjacency = new Map<T, Set<T>>();
  private readonly sectors = new Set<T>();

  addVertex(vertex: T): boolean {
    const hadVertex = this.sectors.has(vertex);
    this.sectors.add(vertex);
    if (!this.adjacency.has(vertex)) {
      this.adjacency.set(vertex, new Set<T>());
    }
    return !hadVertex;
  }

  getVertexCount(): number {
    return this.sectors.size;
  }

  addEdge(from: T, to: T): void {
    this.addVertex(from);
    this.addVertex(to);
    this.adjacency.get(from)!.add(to);
    this.adjacency.get(to)!.add(from);
  }

  bfsOrder(start: T, queue: QueueContract<T>): T[] {
    if (!this.adjacency.has(start)) {
      return [];
    }

    const visited = new Set<T>([start]);
    const order: T[] = [];
    queue.enqueue(start);

    while (!queue.isEmpty()) {
      const current = queue.dequeue()!;
      order.push(current);

      const neighbors = this.adjacency.get(current);
      if (!neighbors) continue;

      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.enqueue(neighbor);
        }
      }
    }

    return order;
  }

  shortestUnweightedPath(start: T, target: T, queue: QueueContract<T>): T[] | null {
    if (!this.adjacency.has(start) || !this.adjacency.has(target)) {
      return null;
    }

    if (start === target) {
      return [start];
    }

    const visited = new Set<T>([start]);
    const parent = new Map<T, T>();
    queue.enqueue(start);

    while (!queue.isEmpty()) {
      const current = queue.dequeue()!;

      if (current === target) {
        const path: T[] = [];
        let step: T | undefined = target;
        while (step !== undefined) {
          path.push(step);
          step = parent.get(step);
        }
        return path.reverse();
      }

      const neighbors = this.adjacency.get(current);
      if (!neighbors) continue;

      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          parent.set(neighbor, current);
          queue.enqueue(neighbor);
        }
      }
    }

    return null;
  }
}
