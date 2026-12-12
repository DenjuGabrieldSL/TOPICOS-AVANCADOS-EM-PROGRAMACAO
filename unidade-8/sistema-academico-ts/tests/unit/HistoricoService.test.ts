import { describe, expect, it } from "vitest";
import { HistoricoService } from "../../src/services/HistoricoService.js";
import { MapEstudanteRepository } from "../../src/repositories/MapEstudanteRepository.js";

describe("HistoricoService", () => {
  it("desfaz somente a última alteração", () => {
    const repo = new MapEstudanteRepository();
    repo.save({ matricula: "2026001", nome: "Ana Silva", curso: "TADS" });

    const historico = new HistoricoService(repo);
    historico.alterarNome("2026001", "Ana Souza");
    historico.alterarNome("2026001", "Ana Costa");

    expect(historico.tamanhoHistorico).toBe(2);
    historico.desfazer();

    expect(repo.findByMatricula("2026001")?.nome).toBe("Ana Souza");
    expect(historico.tamanhoHistorico).toBe(1);
  });

  it("sem histórico retorna undefined", () => {
    const historico = new HistoricoService(new MapEstudanteRepository());
    expect(historico.desfazer()).toBeUndefined();
  });
});
