import { Stack } from "../collections/Stack.js";
import type { AlteracaoNome } from "../domain/models/AlteracaoNome.js";
import type { EstudanteRepository } from "../repositories/EstudanteRepository.js";
import { validarMatricula } from "../domain/validators/validarMatricula.js";
import { validarTexto } from "../domain/validators/validarTexto.js";

export class HistoricoService {
  private historico = new Stack<AlteracaoNome>();

  constructor(private readonly repository: EstudanteRepository) {}

  alterarNome(matriculaValor: string, novoNomeValor: string): boolean {
    const matricula = validarMatricula(matriculaValor);
    const novoNome = validarTexto(novoNomeValor, "Nome");
    const estudante = this.repository.findByMatricula(matricula);

    if (estudante === undefined) return false;

    this.historico.push({
      matricula,
      valorAnterior: estudante.nome,
      valorNovo: novoNome
    });

    this.repository.save({ ...estudante, nome: novoNome });
    return true;
  }

  desfazer(): AlteracaoNome | undefined {
    const alteracao = this.historico.pop();

    if (alteracao === undefined) return undefined;

    const estudante = this.repository.findByMatricula(alteracao.matricula);

    if (estudante === undefined) return undefined;

    this.repository.save({
      ...estudante,
      nome: alteracao.valorAnterior
    });

    // Não adiciona uma nova alteração ao histórico.
    return alteracao;
  }

  get tamanhoHistorico(): number {
    return this.historico.size;
  }
}
