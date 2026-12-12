import { describe, expect, it } from "vitest";
import { MapEstudanteRepository } from "../../src/repositories/MapEstudanteRepository.js";

describe("MapEstudanteRepository", () => {
  it("salva e consulta estudante", () => {
    const repo = new MapEstudanteRepository();
    repo.save({ matricula: "2026001", nome: "Ana", curso: "TADS" });
    expect(repo.findByMatricula("2026001")?.nome).toBe("Ana");
    expect(repo.count()).toBe(1);
  });

  it("atualiza sem aumentar o tamanho", () => {
    const repo = new MapEstudanteRepository();
    repo.save({ matricula: "2026001", nome: "Ana", curso: "TADS" });
    repo.save({ matricula: "2026001", nome: "Ana Souza", curso: "TADS" });
    expect(repo.count()).toBe(1);
    expect(repo.findByMatricula("2026001")?.nome).toBe("Ana Souza");
  });

  it("retorna undefined para chave ausente", () => {
    const repo = new MapEstudanteRepository();
    expect(repo.findByMatricula("2026001")).toBeUndefined();
  });

  it("exclui chave presente e depois retorna false", () => {
    const repo = new MapEstudanteRepository();
    repo.save({ matricula: "2026001", nome: "Ana", curso: "TADS" });
    expect(repo.delete("2026001")).toBe(true);
    expect(repo.delete("2026001")).toBe(false);
  });
});
