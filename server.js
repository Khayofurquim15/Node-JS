import express from "express";

// GET - PEGAR
// POST - CRIAR
// PUT / PATCH - EDITAR UM OU VARIOS
// DELETE - REMOVER
 
const app = express();
app.use(express.json())
const PORT = 3000;

const listaProdutos = [
    {id:1, name:"Batata", price: 5},
    {id:2, name:"Feijao", price: 10}
];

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


app.get('/produtos/:id', (req, res)=> {
    const id = Number(req.params.id);

    const findProduto = listaProdutos.find((produto) => produto.id === id);
    res.json(findProduto);
});

app.listen(PORT, ()=> console.log(`O servidor está rodando na porta ${PORT} `));
