import express from "express";

const app = express();
const router = express.Router();

const listaProdutos = [];

router.post('/', async (req, res)=> {
    try {
        const {name, price} = await req.body;

        const produto = {
            id: Date.now(),
            name: name.toLowerCase(),
            price: Number(price)
        };

        listaProdutos.push(produto);
        res.json({message: 'Produto cadastrado!'});
        console.log(listaProdutos);
        
    } catch (error) {
        console.log(error)
        res.json({message: 'Erro no servidor...'})
    };
});

export default router;