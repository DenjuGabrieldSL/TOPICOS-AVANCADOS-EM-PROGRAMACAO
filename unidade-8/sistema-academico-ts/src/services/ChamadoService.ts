import { Queue } from "../collections/Queue.js";
import type { Chamado } from "../domain/models/Chamado.js";

export class ChamadoService {
  private fila = new Queue<Chamado>();

  enfileirar(chamado: Chamado): void {
    this.fila.enqueue(chamado);
  }

  atenderProximo(): Chamado | undefined {
    return this.fila.dequeue();
  }

  consultarProximo(): Chamado | undefined {
    return this.fila.front();
  }

  get tamanhoFila(): number {
    return this.fila.size;
  }
}
