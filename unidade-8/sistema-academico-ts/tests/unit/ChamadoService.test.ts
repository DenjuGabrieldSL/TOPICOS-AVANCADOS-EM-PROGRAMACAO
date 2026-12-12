import { describe, expect, it } from "vitest";
import { ChamadoService } from "../../src/services/ChamadoService.js";

describe("ChamadoService", () => {
  it("atende chamados em FIFO e retorna undefined quando vazia", () => {
    const service = new ChamadoService();
    service.enfileirar({ id: 101 });
    service.enfileirar({ id: 102 });
    service.enfileirar({ id: 103 });

    expect(service.atenderProximo()?.id).toBe(101);
    expect(service.atenderProximo()?.id).toBe(102);
    expect(service.atenderProximo()?.id).toBe(103);
    expect(service.atenderProximo()).toBeUndefined();
  });
});
