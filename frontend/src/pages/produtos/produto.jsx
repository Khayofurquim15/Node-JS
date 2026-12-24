import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

function ProdutoRoute(){
    
    const [status, setStatus] = useState(null);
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
            
            setStatus('ok');
        } catch (error) {
            console.log(error);
            setStatus(<button onClick={pegarLista} >Tentar novamente</button>);
        };
    };

    useEffect(()=> {
        pegarLista();
    }, []);
    console.log(lista)

    const produto = lista.find(item => item.id === Number(id));
    
    return(
        <div>
            <h1>Essa é a rota de produto</h1>

            {status && <div>
                <h2>Nome do produto: {produto == undefined ? 'Carregando...': produto.name} </h2>
                <h2>Preço do produto: R$ {produto == undefined ? 'Carregando...' : Number(produto.price).toFixed(2)} </h2>
            </div>}


            <Link to={"/"} >Voltar ao Home</Link>
        </div>
    );
};

export default ProdutoRoute;