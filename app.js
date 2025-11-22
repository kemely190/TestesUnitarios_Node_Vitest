import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
app.use(express.json());

const prisma = new PrismaClient();

// Rota GET para listar alunos
app.get("/alunos", async (req, res) => {
  const alunos = await prisma.aluno.findMany();
  res.json(alunos);
});

// Rota POST para cadastrar aluno
app.post("/alunos", async (req, res) => {
  const { nome, email } = req.body;

  const aluno = await prisma.aluno.create({
    data: { nome, email },
  });

  res.status(201).json(aluno);
});

export default app;
