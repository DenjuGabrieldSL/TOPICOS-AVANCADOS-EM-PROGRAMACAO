import { InvalidEnrollmentError } from "../errors/InvalidEnrollmentError.js";

export function validarTexto(valor: string, campo: string): string {
  const texto = valor.trim();

  if (texto.length === 0) {
    throw new InvalidEnrollmentError(`${campo} não pode ficar vazio.`);
  }

  return texto;
}
