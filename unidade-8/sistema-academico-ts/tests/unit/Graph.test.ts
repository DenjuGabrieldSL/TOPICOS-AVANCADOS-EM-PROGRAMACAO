import { describe, expect, it } from "vitest";
import { Graph } from "../../src/graphs/Graph.js";

describe("Graph", () => {
  it("encontra caminho mínimo com BFS", () => {
    const graph = new Graph();
    graph.addEdge("A", "B");
    graph.addEdge("B", "C");
    graph.addEdge("A", "D");
    graph.addEdge("D", "C");

    const path = graph.shortestUnweightedPath("A", "C");
    expect(path).not.toBeNull();
    expect(path?.length).toBe(3);
  });

  it("retorna null para vértice inexistente ou desconectado", () => {
    const graph = new Graph();
    graph.addVertex("A");
    graph.addVertex("B");

    expect(graph.shortestUnweightedPath("A", "B")).toBeNull();
    expect(graph.shortestUnweightedPath("A", "X")).toBeNull();
  });

  it("origem igual ao destino retorna um único vértice", () => {
    const graph = new Graph();
    graph.addVertex("A");
    expect(graph.shortestUnweightedPath("A", "A")).toEqual(["A"]);
  });
});
