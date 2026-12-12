import type { Estudante } from "../domain/models/Estudante.js";
import type { EstudanteRepository } from "./EstudanteRepository.js";

export class MapEstudanteRepository implements EstudanteRepository {
  private estudantes = new Map<string, Estudante>();

  save(estudante: Estudante): void {
    this.estudantes.set(estudante.matricula, { ...estudante });
  }

  findByMatricula(matricula: string): Estudante | undefined {
    const estudante = this.estudantes.get(matricula);
    return estudante === undefined ? undefined : { ...estudante };
  }

  findAll(): Estudante[] {
    return Array.from(this.estudantes.values()).map((item) => ({ ...item }));
  }

  delete(matricula: string): boolean {
    return this.estudantes.delete(matricula);
  }

  count(): number {
    return this.estudantes.size;
  }
}
