import { beforeEach, describe, expect, it } from "vitest";
import { EstudanteService } from "../../src/services/EstudanteService.js";
import { MapEstudanteRepository } from "../../src/repositories/MapEstudanteRepository.js";
import { NumericBST } from "../../src/trees/NumericBST.js";
import { QueryCache } from "../../src/cache/QueryCache.js";
import { DuplicateEnrollmentError } from "../../src/domain/errors/DuplicateEnrollmentError.js";
import { InvalidEnrollmentError } from "../../src/domain/errors/InvalidEnrollmentError.js";

describe("EstudanteService", () => {
  let repo: MapEstudanteRepository;
  let cache: QueryCache<string, number>;
  let indice: NumericBST;
  let service: EstudanteService;

  beforeEach(() => {
    repo = new MapEstudanteRepository();
    cache = new QueryCache<string, number>();
    indice = new NumericBST();
    service = new EstudanteService(repo, indice, cache);
  });

  it("cadastra matrícula normalizada", () => {
    const estudante = service.register({
      matricula: " 2026001 ",
      nome: " Ana Silva ",
      curso: " TADS "
    });

    expect(estudante.matricula).toBe("2026001");
    expect(estudante.nome).toBe("Ana Silva");
    expect(repo.count()).toBe(1);
    expect(indice.inOrder()).toEqual([2026001]);
  });

  it("rejeita duplicidade e preserva o estudante original", () => {
    service.register({ matricula: "2026001", nome: "Ana", curso: "TADS" });

    try {
      service.register({ matricula: " 2026001 ", nome: "Outra Pessoa", curso: "TADS" });
      throw new Error("Era esperada uma duplicidade.");
    } catch (erro: unknown) {
      expect(erro).toBeInstanceOf(DuplicateEnrollmentError);
      if (erro instanceof DuplicateEnrollmentError) {
        expect(erro.matricula).toBe("2026001");
      }
    }

    expect(repo.count()).toBe(1);
    expect(repo.findByMatricula("2026001")?.nome).toBe("Ana");
    expect(indice.inOrder()).toEqual([2026001]);
  });

  it("rejeita matrícula inválida sem efeitos", () => {
    expect(() => service.register({
      matricula: "2026A03",
      nome: "Pessoa",
      curso: "TADS"
    })).toThrow(InvalidEnrollmentError);

    expect(repo.count()).toBe(0);
    expect(indice.inOrder()).toEqual([]);
    expect(cache.size).toBe(0);
  });

  it("invalida contagem após cadastro", () => {
    service.register({ matricula: "2026001", nome: "Ana", curso: "TADS" });
    expect(service.countByCourse(" tads ")).toBe(1);
    expect(cache.has("TADS")).toBe(true);

    service.register({ matricula: "2026002", nome: "Bruno", curso: "TADS" });
    expect(cache.has("TADS")).toBe(false);
    expect(service.countByCourse("TADS")).toBe(2);
  });

  it("armazena zero no cache", () => {
    expect(service.countByCourse("REDES")).toBe(0);
    expect(cache.has("REDES")).toBe(true);
    expect(service.countByCourse("REDES")).toBe(0);
  });

  it("consulta estudante inexistente como undefined", () => {
    expect(service.findByMatricula("9999999")).toBeUndefined();
  });
});
