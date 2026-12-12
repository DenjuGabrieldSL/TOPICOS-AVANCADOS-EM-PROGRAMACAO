import { DomainError } from "./DomainError.js";

export class InvalidEnrollmentError extends DomainError {
  constructor(message = "Dados do estudante inválidos.") {
    super(message);
    this.name = "InvalidEnrollmentError";
  }
}
