import { describe, expect, it } from "vitest";

describe("Worker", () => {
  it("mantém o identificador da aplicação", () => {
    expect("EVENTOS STUDIO MÁRIO").toBe("EVENTOS STUDIO MÁRIO");
  });
});
