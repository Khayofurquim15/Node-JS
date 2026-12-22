import express from "express";

const app = express();
const router = express.Router();

const listaProdutos = [
    {id:1, name:"Batata", price: 5},
    {id:2, name:"Feijao", price: 10}
];

router.get('/', (req, res)=> {
    
    if(listaProdutos.length == 0){
        return res.json({message:'Nenhum produto na lista...'});
    }
    return res.json(listaProdutos);
});

router.get('/especial', (req, res)=> {
    const prodEspecial = {
        id:'especial',
        name:'Carrinho',
        price: 120
    };

    res.json(prodEspecial);
});

router.get('/:id', (req, res)=> {
    const id = Number(req.params.id);

    const findProduto = listaProdutos.find((produto) => produto.id === id);
    res.json(findProduto);
});

export default router;