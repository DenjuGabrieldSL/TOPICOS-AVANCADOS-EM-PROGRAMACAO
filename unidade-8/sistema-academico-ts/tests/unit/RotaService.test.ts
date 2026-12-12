import { describe, expect, it } from "vitest";
import { Graph } from "../../src/graphs/Graph.js";
import { RotaService } from "../../src/services/RotaService.js";
import { SectorNotFoundError } from "../../src/domain/errors/SectorNotFoundError.js";

describe("RotaService", () => {
  it("lança erro quando o setor não existe", () => {
    const graph = new Graph();
    graph.addVertex("PORTARIA");
    const service = new RotaService(graph);

    expect(() => service.consultarRota("PORTARIA", "INEXISTENTE"))
      .toThrow(SectorNotFoundError);
  });

  it("distingue setores existentes sem rota", () => {
    const graph = new Graph();
    graph.addVertex("PORTARIA");
    graph.addVertex("SETOR_ISOLADO");
    const service = new RotaService(graph);

    expect(service.consultarRota("PORTARIA", "SETOR_ISOLADO")).toBeNull();
  });
});
