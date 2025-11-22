import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";

function soma(a, b) {
  return a + b;
}

describe("Teste unitário simple e rota", () => {
  it("soma dois números", () => {
    expect(soma(2, 3)).toBe(5);
  });

  it("GET /alunos retorna 200", async () => {
    const res = await request(app).get("/alunos");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});