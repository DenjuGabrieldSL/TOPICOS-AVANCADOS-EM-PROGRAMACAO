import { Queue } from "../collections/Queue.js";

export class Graph {
  private adjacency = new Map<string, Set<string>>();

  addVertex(vertex: string): void {
    if (!this.adjacency.has(vertex)) {
      this.adjacency.set(vertex, new Set());
    }
  }

  hasVertex(vertex: string): boolean {
    return this.adjacency.has(vertex);
  }

  addEdge(origin: string, destination: string): void {
    this.addVertex(origin);
    this.addVertex(destination);
    this.adjacency.get(origin)?.add(destination);
    this.adjacency.get(destination)?.add(origin);
  }

  shortestUnweightedPath(origin: string, destination: string): string[] | null {
    if (!this.hasVertex(origin) || !this.hasVertex(destination)) {
      return null;
    }

    if (origin === destination) {
      return [origin];
    }

    const queue = new Queue<string[]>();
    const visited = new Set<string>([origin]);
    queue.enqueue([origin]);

    while (!queue.isEmpty()) {
      const path = queue.dequeue();
      if (path === undefined) continue;

      const current = path[path.length - 1];

      if (current === undefined) continue;

      for (const neighbor of this.adjacency.get(current) ?? []) {
        if (visited.has(neighbor)) continue;

        const nextPath = [...path, neighbor];

        if (neighbor === destination) {
          return nextPath;
        }

        visited.add(neighbor);
        queue.enqueue(nextPath);
      }
    }

    return null;
  }
}
