import express from "express";

// GET - PEGAR
// POST - CRIAR
// PUT / PATCH - EDITAR UM OU VARIOS
// DELETE - REMOVER
 
const app = express();
app.use(express.json())
const PORT = 3000;

const listaUsuarios = [];

app.post('/cadastro', (req, res)=>{

    const usuario = req.body;

    listaUsuarios.push(usuario);
    res.status(201).json(listaUsuarios);
});

app.listen(PORT, ()=> console.log(`O servidor está rodando na porta ${PORT} `));
