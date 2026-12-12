import type { Estudante } from "../domain/models/Estudante.js";

export interface EstudanteRepository {
  save(estudante: Estudante): void;
  findByMatricula(matricula: string): Estudante | undefined;
  findAll(): Estudante[];
  delete(matricula: string): boolean;
  count(): number;
}
