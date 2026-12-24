import express from "express";
import cors from "cors";
import message from "./routes/message.js";
import produtos from "./routes/produtos.js";

// GET - PEGAR
// POST - CRIAR
// PUT / PATCH - EDITAR UM OU VARIOS
// DELETE - REMOVER
 
const app = express();
app.use(express.json());
const PORT = 3000;

// permite que o navegador reconheça e deixe a troca entre portas diferentes
app.use(cors({ origin: "http://localhost:5173" }));

// Organiza as rotas e deixa separadas

app.use('/message', message);

app.use('/produtos', produtos);

app.listen(PORT, ()=> console.log(`O servidor está rodando na porta ${PORT} `));
