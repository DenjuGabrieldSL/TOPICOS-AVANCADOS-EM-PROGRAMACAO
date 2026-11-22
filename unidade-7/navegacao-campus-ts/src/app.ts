import { AcademicResultCache } from "./cache/AcademicResultCache";
import { Queue } from "./collections/Queue";
import { UndirectedGraph } from "./graphs/UndirectedGraph";
import { Chamado } from "./models/Chamado";
import { Estudante } from "./models/Estudante";
import { InMemoryRepository } from "./repositories/InMemoryRepository";
import { NumericBST } from "./trees/NumericBST";

interface ResultadoAcademico {
  matricula: string;
  media: number;
}

function run(): void {
  const studentRepository = new InMemoryRepository<string, Estudante>();
  const ticketRepository = new InMemoryRepository<string, Chamado>();

  const estudantesIniciais: Estudante[] = [
    { matricula: "2026003", nome: "Carla Lima", curso: "TADS" },
    { matricula: "2026001", nome: "Ana Silva", curso: "TADS" },
    { matricula: "2026005", nome: "Diego Santos", curso: "Redes" },
    { matricula: "2026002", nome: "Bruno Souza", curso: "TADS" },
    { matricula: "2026004", nome: "Elisa Rocha", curso: "Redes" },
  ];

  for (const estudante of estudantesIniciais) {
    studentRepository.save(estudante.matricula, estudante);
  }

  ticketRepository.save("101", {
    id: "101",
    descricao: "Conta bloqueada",
    status: "ABERTO",
  });
  ticketRepository.save("102", {
    id: "102",
    descricao: "Acesso ao laboratório",
    status: "EM_ATENDIMENTO",
  });

  console.log("=== REPOSITÓRIOS ===");
  const est2026001 = studentRepository.findById("2026001");
  console.log(
    est2026001
      ? `Estudante ${est2026001.matricula}: ${est2026001.nome} (${est2026001.curso})`
      : "Estudante 2026001: não encontrado"
  );

  const estAusente = studentRepository.findById("9999999");
  console.log(
    estAusente
      ? `Estudante ${estAusente.matricula}: ${estAusente.nome} (${estAusente.curso})`
      : "Estudante 9999999: não encontrado"
  );

  const chamado101 = ticketRepository.findById("101");
  console.log(
    chamado101
      ? `Chamado ${chamado101.id}: ${chamado101.descricao} [${chamado101.status}]`
      : "Chamado 101: não encontrado"
  );

  const chamadoAusente = ticketRepository.findById("999");
  console.log(
    chamadoAusente
      ? `Chamado ${chamadoAusente.id}: ${chamadoAusente.descricao} [${chamadoAusente.status}]`
      : "Chamado 999: não encontrado"
  );

  const campusGraph = new UndirectedGraph<string>();
  const setores = [
    "PORTARIA",
    "PÁTIO",
    "DIATINF",
    "BIBLIOTECA",
    "LABORATÓRIOS",
    "AUDITÓRIO",
    "RESTAURANTE",
    "GINÁSIO",
  ];

  for (const setor of setores) {
    campusGraph.addVertex(setor);
  }

  const tamanhoAntesDuplicar = campusGraph.getVertexCount();
  campusGraph.addVertex("DIATINF");
  const tamanhoDepoisDuplicar = campusGraph.getVertexCount();
  const duplicarAlterouTamanho = tamanhoAntesDuplicar !== tamanhoDepoisDuplicar;

  console.log("\n=== SETORES E SET ===");
  console.log(`Setores únicos: ${tamanhoDepoisDuplicar}`);
  console.log(`Duplicar DIATINF alterou o tamanho? ${duplicarAlterouTamanho}`);

  const bst = new NumericBST();
  for (const estudante of estudantesIniciais) {
    bst.insert(Number(estudante.matricula));
  }
  const insercaoDuplicadaAceita = bst.insert(2026001);

  console.log("\n=== ÍNDICE BST ===");
  console.log(`Matrículas em ordem: ${bst.inOrder().join(", ")}`);
  console.log(`Altura: ${bst.height()}`);
  console.log(`Contém 2026004? ${bst.contains(2026004)}`);
  console.log(`Inserção duplicada aceita? ${insercaoDuplicadaAceita}`);

  const resultCache = new AcademicResultCache<string, ResultadoAcademico>();
  const fonteAcademica = (matricula: string): ResultadoAcademico => {
    if (matricula === "2026001") {
      return { matricula, media: 8.4 };
    }
    return { matricula, media: 0 };
  };

  const primeiraConsulta = resultCache.get("2026001", fonteAcademica)!;
  const segundaConsulta = resultCache.get("2026001", fonteAcademica)!;

  console.log("\n=== CACHE ===");
  console.log(`Primeira consulta: média ${primeiraConsulta.media.toFixed(1)}`);
  console.log(`Segunda consulta: média ${segundaConsulta.media.toFixed(1)}`);
  console.log(`Consultas à fonte: ${resultCache.getSourceQueriesCount()}`);
  console.log(`Métricas: ${JSON.stringify(resultCache.getMetrics())}`);

  const invalidado = resultCache.invalidate("2026001");
  console.log(`Cache invalidado? ${invalidado}`);
  console.log(`Cache possui 2026001? ${resultCache.has("2026001")}`);

  campusGraph.addEdge("PORTARIA", "PÁTIO");
  campusGraph.addEdge("PÁTIO", "DIATINF");
  campusGraph.addEdge("PÁTIO", "BIBLIOTECA");
  campusGraph.addEdge("DIATINF", "LABORATÓRIOS");
  campusGraph.addEdge("BIBLIOTECA", "AUDITÓRIO");
  campusGraph.addEdge("AUDITÓRIO", "RESTAURANTE");
  campusGraph.addEdge("RESTAURANTE", "PÁTIO");

  const ordemBfs = campusGraph.bfsOrder("PORTARIA", new Queue<string>());
  const rotaExistente = campusGraph.shortestUnweightedPath(
    "PORTARIA",
    "LABORATÓRIOS",
    new Queue<string>()
  );
  const rotaInexistente = campusGraph.shortestUnweightedPath(
    "PORTARIA",
    "GINÁSIO",
    new Queue<string>()
  );

  console.log("\n=== GRAFO E BFS ===");
  console.log(`Ordem BFS: ${ordemBfs.join(" -> ")}`);
  console.log(
    `Rota existente: ${rotaExistente ? rotaExistente.join(" -> ") : "não encontrada"}`
  );
  console.log(
    `Rota inexistente: ${rotaInexistente ? rotaInexistente.join(" -> ") : "não encontrada"}`
  );
}

run();
