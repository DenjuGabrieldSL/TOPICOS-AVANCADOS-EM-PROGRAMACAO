import { describe, expect, it } from "vitest";
import { NumericBST } from "../../src/trees/NumericBST.js";

describe("NumericBST", () => {
  it("árvore vazia tem altura -1", () => {
    expect(new NumericBST().height()).toBe(-1);
  });

  it("folha tem altura zero", () => {
    const tree = new NumericBST();
    tree.insert(10);
    expect(tree.height()).toBe(0);
  });

  it("não insere duplicata e retorna percurso ordenado", () => {
    const tree = new NumericBST();
    tree.insert(2026001);
    tree.insert(2026002);
    expect(tree.insert(2026001)).toBe(false);
    expect(tree.inOrder()).toEqual([2026001, 2026002]);
  });
});
