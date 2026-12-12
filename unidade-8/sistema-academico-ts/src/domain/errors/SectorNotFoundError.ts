import { DomainError } from "./DomainError.js";

export class SectorNotFoundError extends DomainError {
  readonly setor: string;

  constructor(setor: string) {
    super(`O setor ${setor} não está cadastrado.`);
    this.name = "SectorNotFoundError";
    this.setor = setor;
  }
}
