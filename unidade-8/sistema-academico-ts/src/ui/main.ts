import { Controlador } from "./Controlador.js";

const controlador = new Controlador();

const resultado = document.querySelector<HTMLPreElement>("#resultado");

function mostrar(mensagem: string): void {
  if (resultado !== null) {
    resultado.textContent = mensagem;
  }
}

function campo(id: string): string {
  const elemento = document.getElementById(id);

  if (elemento instanceof HTMLInputElement) {
    return elemento.value;
  }

  return "";
}

const cadastro = document.getElementById("form-cadastro");

cadastro?.addEventListener("submit", (evento: SubmitEvent) => {
  evento.preventDefault();

  mostrar(controlador.cadastrar(
    campo("matricula"),
    campo("nome"),
    campo("curso")
  ));
});

const consulta = document.getElementById("form-consulta");

consulta?.addEventListener("submit", (evento: SubmitEvent) => {
  evento.preventDefault();
  mostrar(controlador.consultar(campo("matricula-consulta")));
});

document.getElementById("btn-alterar")?.addEventListener("click", () => {
  mostrar(controlador.alterarNome(
    campo("matricula-edicao"),
    campo("novo-nome")
  ));
});

document.getElementById("btn-desfazer")?.addEventListener("click", () => {
  mostrar(controlador.desfazerNome());
});

document.getElementById("btn-contagem")?.addEventListener("click", () => {
  mostrar(controlador.contarCurso(campo("curso-contagem")));
});

document.getElementById("btn-enfileirar")?.addEventListener("click", () => {
  mostrar(controlador.adicionarChamado(Number(campo("id-chamado"))));
});

document.getElementById("btn-atender")?.addEventListener("click", () => {
  mostrar(controlador.atenderChamado());
});

document.getElementById("btn-rota")?.addEventListener("click", () => {
  mostrar(controlador.consultarRota(campo("origem"), campo("destino")));
});
