import express from "express";

// GET - PEGAR
// POST - CRIAR
// PUT / PATCH - EDITAR UM OU VARIOS
// DELETE - REMOVER
 
const app = express();
app.use(express.json())
const PORT = 3000;

const listaProdutos = [];

app.post('/cadastrar', (req, res)=>{

    const produto = req.body;

    listaProdutos.push(produto);
    res.status(201).json(listaProdutos);
});

app.get('/produtos', (req, res)=> {
    
    if(listaProdutos.length == 0){
        res.json({message:'Nenhum produto na lista...'});
    }
    res.json(listaProdutos);
});


app.listen(PORT, ()=> console.log(`O servidor está rodando na porta ${PORT} `));
