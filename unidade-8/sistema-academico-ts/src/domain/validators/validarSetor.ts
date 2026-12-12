import { InvalidEnrollmentError } from "../errors/InvalidEnrollmentError.js";

export function normalizarSetor(setor: string): string {
  const normalizado = setor.trim().toUpperCase();

  if (normalizado.length === 0) {
    throw new InvalidEnrollmentError("O código do setor não pode ficar vazio.");
  }

  return normalizado;
}
