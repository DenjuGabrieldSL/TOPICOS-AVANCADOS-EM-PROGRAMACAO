import { DomainError } from "./DomainError.js";

export class DuplicateEnrollmentError extends DomainError {
  readonly matricula: string;

  constructor(matricula: string) {
    super(`A matrícula ${matricula} já está cadastrada.`);
    this.name = "DuplicateEnrollmentError";
    this.matricula = matricula;
  }
}
