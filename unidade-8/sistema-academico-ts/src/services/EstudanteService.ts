import type { Estudante } from "../domain/models/Estudante.js";
import { DuplicateEnrollmentError } from "../domain/errors/DuplicateEnrollmentError.js";
import { validarMatricula } from "../domain/validators/validarMatricula.js";
import { validarTexto } from "../domain/validators/validarTexto.js";
import type { EstudanteRepository } from "../repositories/EstudanteRepository.js";
import { NumericBST } from "../trees/NumericBST.js";
import { QueryCache } from "../cache/QueryCache.js";

export class EstudanteService {
  constructor(
    private readonly repository: EstudanteRepository,
    private readonly indice: NumericBST,
    private readonly cache: QueryCache<string, number>
  ) {}

  register(dados: Estudante): Estudante {
    const matricula = validarMatricula(dados.matricula);
    const nome = validarTexto(dados.nome, "Nome");
    const curso = validarTexto(dados.curso, "Curso");

    if (this.repository.findByMatricula(matricula) !== undefined) {
      throw new DuplicateEnrollmentError(matricula);
    }

    const estudante: Estudante = { matricula, nome, curso };

    // Os efeitos coordenados do cadastro ficam centralizados neste serviço.
    this.repository.save(estudante);
    this.indice.insert(Number(matricula));
    this.cache.invalidate(curso.trim().toUpperCase());

    return { ...estudante };
  }

  findByMatricula(valor: string): Estudante | undefined {
    const matricula = validarMatricula(valor);
    return this.repository.findByMatricula(matricula);
  }

  countByCourse(curso: string): number {
    const chave = validarTexto(curso, "Curso").toUpperCase();

    if (this.cache.has(chave)) {
      const valorEmCache = this.cache.get(chave);
      if (valorEmCache !== undefined) return valorEmCache;
    }

    const total = this.repository.findAll().filter(
      (estudante) => estudante.curso.trim().toUpperCase() === chave
    ).length;

    this.cache.set(chave, total);
    return total;
  }

  getAll(): Estudante[] {
    return this.repository.findAll();
  }

  getIndexInOrder(): number[] {
    return this.indice.inOrder();
  }
}
