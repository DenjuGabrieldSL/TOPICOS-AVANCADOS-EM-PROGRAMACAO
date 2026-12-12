import { describe, expect, it } from "vitest";
import { QueryCache } from "../../src/cache/QueryCache.js";

describe("QueryCache", () => {
  it("armazena e recupera valores", () => {
    const cache = new QueryCache<string, number>();
    cache.set("TADS", 2);
    expect(cache.get("TADS")).toBe(2);
  });

  it("invalida uma chave", () => {
    const cache = new QueryCache<string, number>();
    cache.set("TADS", 2);
    expect(cache.invalidate("TADS")).toBe(true);
    expect(cache.has("TADS")).toBe(false);
  });

  it("preserva zero como resultado válido", () => {
    const cache = new QueryCache<string, number>();
    cache.set("REDES", 0);
    expect(cache.has("REDES")).toBe(true);
    expect(cache.get("REDES")).toBe(0);
  });
});
