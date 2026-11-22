export type StatusChamado = "ABERTO" | "EM_ATENDIMENTO" | "FECHADO";

export interface Chamado {
  id: string;
  descricao: string;
  status: StatusChamado;
}
