import { MapEstudanteRepository } from "./repositories/MapEstudanteRepository.js";
import { QueryCache } from "./cache/QueryCache.js";
import { NumericBST } from "./trees/NumericBST.js";
import { Graph } from "./graphs/Graph.js";
import { EstudanteService } from "./services/EstudanteService.js";
import { HistoricoService } from "./services/HistoricoService.js";
import { ChamadoService } from "./services/ChamadoService.js";
import { ConsultaService } from "./services/ConsultaService.js";
import { RotaService } from "./services/RotaService.js";

export const repository = new MapEstudanteRepository();
export const cache = new QueryCache<string, number>();
export const indice = new NumericBST();

export const estudanteService = new EstudanteService(
  repository,
  indice,
  cache
);

export const historicoService = new HistoricoService(repository);
export const chamadoService = new ChamadoService();
export const consultaService = new ConsultaService(repository);

export const graph = new Graph();

const setores = [
  "PORTARIA",
  "PÁTIO",
  "DIATINF",
  "LABORATÓRIOS",
  "BIBLIOTECA",
  "REFEITÓRIO",
  "SETOR_ISOLADO"
];

for (const setor of setores) {
  graph.addVertex(setor);
}

graph.addEdge("PORTARIA", "PÁTIO");
graph.addEdge("PÁTIO", "DIATINF");
graph.addEdge("DIATINF", "LABORATÓRIOS");
graph.addEdge("PÁTIO", "BIBLIOTECA");
graph.addEdge("BIBLIOTECA", "REFEITÓRIO");
graph.addEdge("REFEITÓRIO", "PÁTIO");
graph.addEdge("LABORATÓRIOS", "BIBLIOTECA");

export const rotaService = new RotaService(graph);
