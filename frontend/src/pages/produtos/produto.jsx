import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

function ProdutoRoute(){
    
    const [status, setStatus] = useState('');
    const [lista, setLista] = useState([]);
    const { id } = useParams();

    async function pegarLista() {
        setStatus('Carregando...');

        try {
            const resposta = await fetch('http://localhost:3000/produtos/pegar');

            if(!resposta.ok){
                throw new Error(`Erro no servidor: ${resposta.status} `);
            }

            const data = await resposta.json();
            setLista(Array.isArray(data) ? data: []);
            
            setStatus('');
        } catch (error) {
            console.log(error);
            setStatus(<button onClick={pegarLista} >Tentar novamente</button>);
        };
    };

    useEffect(()=> {
        pegarLista();
    }, []);

    const produto = lista.find(item => item.id === Number(id));
    
    return(
        <div>
            <h1>Essa é a rota de produto</h1>

            <div>
                <h2>Nome do produto: {produto == undefined ? 'Carregando...': produto.name} </h2>
                <h2>Preço do produto: {produto == undefined ? 'Carregando...' : Number(produto.price).toLocaleString('pt-BR', {style:'currency', currency:'BRL'})} </h2>
                <p>Descrição: {produto == undefined ? 'Carregando...' : produto.desc} </p>
            </div>
            <p> {status} </p>

            <Link to={"/"} >Voltar ao Home</Link>
        </div>
    );
};

export default ProdutoRoute;