import express from "express";

// GET - PEGAR
// POST - CRIAR
// PUT / PATCH - EDITAR UM OU VARIOS
// DELETE - REMOVER
 
const app = express();
app.use(express.json())
const PORT = 3000;

const ObjRes = {
    nome:'khayo',
    idade: 16,
    profissao:'dev'
}

app.get('/', (req, res)=> {
    res.json(ObjRes.nome)
});

app.listen(PORT, ()=>{
    console.log(`O servidor está rodando na porta ${PORT} `)
});

