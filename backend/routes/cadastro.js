import express from "express";

const app = express();
const router = express.Router();
app.use(express.json());

const listaProdutos = [
    {id:1210094, name:'feijao', price:7},
    {id:193041, name:'exemplo', price:99}
];

// rota que adiciona um novo produto
router.post('/', async (req, res)=> {
    try {
        const {name, price} = await req.body;

        const produto = {
            id: Date.now(),
            name: name.toLowerCase(),
            price: Number(price)
        };

        listaProdutos.push(produto);
        return res.json({message: 'Produto cadastrado!'});
        console.log(listaProdutos);
        
    } catch (error) {
        console.log(error)
        return res.json({message: 'Erro no servidor...'});
    };
});

// rota pra pegar a lista pro frontend
router.get('/pegar', (req, res)=> {
    try {
        return res.json(listaProdutos);

    } catch (error) {
        console.log(error)
        return res.json({message: 'Erro no sistema...'})
    }
});

router.delete('/remover/:id', (req, res)=> {
    try {
        const id = Number(req.params.id);// Vem da URL //

        // procura o index do produto pelo id //
        const index = listaProdutos.findIndex(produto => produto.id === id);

        if(index === -1){ // verifica se existe
            res.status(404).json({message:'Produto não encotrado...'});
        }

        // remove 1 item na posição dada (index)
        listaProdutos.splice(index, 1);
        return res.json({message:'Produto removido!'});
        
    } catch (error) {
        console.log(error)
    }
});

export default router;