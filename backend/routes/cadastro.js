import express from "express";

const app = express();
const router = express.Router();
app.use(express.json())

const listaProdutos = [
    {id:12, name:'feijao', price:7},
    {id:99, name:'exemplo', price:99}
];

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

router.get('/pegar', (req, res)=> {
    try {
        return res.json(listaProdutos);

    } catch (error) {
        console.log(error)
        return res.json({message: 'Erro no sistema...'})
    }
});

export default router;