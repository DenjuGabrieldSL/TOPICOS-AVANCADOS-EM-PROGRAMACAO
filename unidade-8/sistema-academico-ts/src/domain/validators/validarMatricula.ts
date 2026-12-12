import { InvalidEnrollmentError } from "../errors/InvalidEnrollmentError.js";

export function normalizarMatricula(valor: string): string {
  return valor.trim();
}

export function validarMatricula(valor: string): string {
  const matricula = normalizarMatricula(valor);

  if (!/^[0-9]{7}$/.test(matricula)) {
    throw new InvalidEnrollmentError(
      "A matrícula deve conter exatamente sete dígitos."
    );
  }

  return matricula;
}
