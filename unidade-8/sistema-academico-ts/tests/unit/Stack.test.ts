import { describe, expect, it } from "vitest";
import { Stack } from "../../src/collections/Stack.js";

describe("Stack", () => {
  it("começa vazia", () => {
    const stack = new Stack<number>();
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size).toBe(0);
  });

  it("segue LIFO", () => {
    const stack = new Stack<number>();
    stack.push(10);
    stack.push(20);
    expect(stack.pop()).toBe(20);
    expect(stack.pop()).toBe(10);
  });

  it("peek consulta sem remover", () => {
    const stack = new Stack<string>();
    stack.push("A");
    expect(stack.peek()).toBe("A");
    expect(stack.size).toBe(1);
  });

  it("pop vazio retorna undefined", () => {
    expect(new Stack<number>().pop()).toBeUndefined();
  });
});
