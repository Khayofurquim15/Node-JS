import express from "express";

const app = express();
const router = express.Router();
app.use(express.json());

const listaProdutos = [
    {id:999999, name:'feijao', price:23, desc:'skkaksoKSKSk'},
    {id:111111, name:'salgado', price:5.75, desc:'cwewkcxwkkwxkkxwlwllxllwxwxzlw'}
];

// rota que adiciona um novo produto
router.post('/cadastro', async (req, res)=> {
    try {
        const {name, price, desc} = await req.body;

        const produto = {
            id: Date.now(),
            name: name.toLowerCase(),
            price: Number(price),
            desc:desc.toLocaleLowerCase()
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

// rota para editar um produto
router.patch('/editar/:id', (req, res)=> {
    try {
        const {newName, newPrice, newDesc} = req.body;
        const id = Number(req.params.id);

        // procura o produto pelo id pego na url
        const produto = listaProdutos.find(item => item.id === id); 

        if(newName !== undefined){
            // formata o valor
            const nameLimpo = String(newName).trim().toLocaleLowerCase();

            if(!nameLimpo){ // verificação
                return res.json({message:'Coloque um nome valido!'})
            }
         // troca os valores direto na lista
         produto.name = nameLimpo;   
        }

        if(newPrice !== undefined ){
            // formata o valor
            const priceLimpo = Number(newPrice);
            
            if(priceLimpo <= 0){ // verificação
                res.json({message:'Coloque um valor valido!'});
            }
         // troca os valores direto na lista
         produto.price = priceLimpo;
        }

        if(newDesc !== undefined){
            const descLimpo = String(newDesc).trim().toLocaleLowerCase();

            if(!descLimpo){
                return res.json({message:'Coloque a descrição valida'});
            }
         produto.desc = descLimpo;
        }

        return res.json({message:'Produto editado!'});
        
    } catch (error) {
        console.log(error);
        return res.json({message:'Erro ao editar produto...'});
    };
});

export default router;