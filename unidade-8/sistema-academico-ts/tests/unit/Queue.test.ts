import { describe, expect, it } from "vitest";
import { Queue } from "../../src/collections/Queue.js";

describe("Queue", () => {
  it("começa vazia", () => {
    const queue = new Queue<number>();
    expect(queue.isEmpty()).toBe(true);
    expect(queue.size).toBe(0);
  });

  it("segue FIFO", () => {
    const queue = new Queue<number>();
    queue.enqueue(101);
    queue.enqueue(102);
    queue.enqueue(103);
    expect(queue.dequeue()).toBe(101);
    expect(queue.dequeue()).toBe(102);
    expect(queue.dequeue()).toBe(103);
  });

  it("front consulta sem remover", () => {
    const queue = new Queue<string>();
    queue.enqueue("primeiro");
    expect(queue.front()).toBe("primeiro");
    expect(queue.size).toBe(1);
  });

  it("dequeue vazio retorna undefined", () => {
    expect(new Queue<number>().dequeue()).toBeUndefined();
  });

  it("permite operações intercaladas e reutilização", () => {
    const queue = new Queue<number>();
    queue.enqueue(1);
    queue.enqueue(2);
    expect(queue.dequeue()).toBe(1);
    queue.enqueue(3);
    expect(queue.dequeue()).toBe(2);
    expect(queue.dequeue()).toBe(3);
    expect(queue.dequeue()).toBeUndefined();
    queue.enqueue(4);
    expect(queue.dequeue()).toBe(4);
  });
});
