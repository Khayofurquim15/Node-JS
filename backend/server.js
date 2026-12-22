import express from "express";
import cors from "cors";

// GET - PEGAR
// POST - CRIAR
// PUT / PATCH - EDITAR UM OU VARIOS
// DELETE - REMOVER
 
const app = express();
app.use(express.json());
const PORT = 3000;

// permite que o navegador reconheça e deixe a troca entre portas diferentes
app.use(cors({ origin: "http://localhost:5173" }));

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
        return res.json({message:'Nenhum produto na lista...'});
    }
    return res.json(listaProdutos);
});


app.get('/produtos/:id', (req, res)=> {
    const id = Number(req.params.id);

    const findProduto = listaProdutos.find((produto) => produto.id === id);
    res.json(findProduto);
});

// mensagem dada ao front end
app.get('/message', (req, res)=> {
    res.json({message: 'Olá aqui é o back-end!'});
});

app.listen(PORT, ()=> console.log(`O servidor está rodando na porta ${PORT} `));
