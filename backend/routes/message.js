import express from "express";

const app = express();
const router = express.Router();


router.get('/', (req, res)=> {
    res.json({message: 'Olá aqui é o back-end!'});
});

router.get('/ex', (req, res)=> {
    res.json({message: 'isso é uma rota alternativa!'})
});


export default router;
