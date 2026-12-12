import {
  estudanteService,
  historicoService,
  chamadoService,
  consultaService,
  rotaService
} from "../index.js";
import type { Chamado } from "../domain/models/Chamado.js";
import { DomainError } from "../domain/errors/DomainError.js";

export class Controlador {
  cadastrar(matricula: string, nome: string, curso: string): string {
    try {
      const estudante = estudanteService.register({ matricula, nome, curso });
      return `Cadastro realizado: ${estudante.nome} (${estudante.matricula}).`;
    } catch (erro: unknown) {
      if (erro instanceof DomainError) return `Erro: ${erro.message}`;
      throw erro;
    }
  }

  consultar(matricula: string): string {
    try {
      const estudante = consultaService.consultar(matricula);
      return estudante === undefined
        ? "Estudante não encontrado."
        : `Encontrado: ${estudante.nome} - ${estudante.curso}`;
    } catch (erro: unknown) {
      if (erro instanceof DomainError) return `Erro: ${erro.message}`;
      throw erro;
    }
  }

  alterarNome(matricula: string, nome: string): string {
    try {
      return historicoService.alterarNome(matricula, nome)
        ? "Nome alterado com sucesso."
        : "Estudante não encontrado para alteração.";
    } catch (erro: unknown) {
      if (erro instanceof DomainError) return `Erro: ${erro.message}`;
      throw erro;
    }
  }

  desfazerNome(): string {
    const alteracao = historicoService.desfazer();
    return alteracao === undefined
      ? "Não existe alteração para desfazer."
      : `Nome restaurado para: ${alteracao.valorAnterior}.`;
  }

  contarCurso(curso: string): string {
    try {
      return `Quantidade de estudantes em ${curso.trim().toUpperCase()}: ${estudanteService.countByCourse(curso)}.`;
    } catch (erro: unknown) {
      if (erro instanceof DomainError) return `Erro: ${erro.message}`;
      throw erro;
    }
  }

  adicionarChamado(id: number): string {
    if (!Number.isInteger(id) || id <= 0) {
      return "Informe um número de chamado válido.";
    }

    const chamado: Chamado = { id };
    chamadoService.enfileirar(chamado);
    return `Chamado ${id} adicionado à fila.`;
  }

  atenderChamado(): string {
    const chamado = chamadoService.atenderProximo();
    return chamado === undefined
      ? "Não existem chamados aguardando atendimento."
      : `Chamado ${chamado.id} atendido.`;
  }

  consultarRota(origem: string, destino: string): string {
    try {
      const rota = rotaService.consultarRota(origem, destino);
      return rota === null
        ? "Os setores existem, mas não há rota entre eles."
        : `Rota encontrada: ${rota.join(" → ")} (${rota.length - 1} arestas).`;
    } catch (erro: unknown) {
      if (erro instanceof DomainError) return `Erro: ${erro.message}`;
      throw erro;
    }
  }
}
