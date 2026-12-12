import { Graph } from "../graphs/Graph.js";
import { SectorNotFoundError } from "../domain/errors/SectorNotFoundError.js";
import { normalizarSetor } from "../domain/validators/validarSetor.js";

export class RotaService {
  constructor(private readonly graph: Graph) {}

  consultarRota(origemValor: string, destinoValor: string): string[] | null {
    const origem = normalizarSetor(origemValor);
    const destino = normalizarSetor(destinoValor);

    if (!this.graph.hasVertex(origem)) {
      throw new SectorNotFoundError(origem);
    }

    if (!this.graph.hasVertex(destino)) {
      throw new SectorNotFoundError(destino);
    }

    return this.graph.shortestUnweightedPath(origem, destino);
  }
}
