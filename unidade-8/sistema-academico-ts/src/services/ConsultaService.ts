import type { Estudante } from "../domain/models/Estudante.js";
import type { EstudanteRepository } from "../repositories/EstudanteRepository.js";
import { validarMatricula } from "../domain/validators/validarMatricula.js";

export class ConsultaService {
  constructor(private readonly repository: EstudanteRepository) {}

  consultar(matriculaValor: string): Estudante | undefined {
    const matricula = validarMatricula(matriculaValor);
    return this.repository.findByMatricula(matricula);
  }
}
