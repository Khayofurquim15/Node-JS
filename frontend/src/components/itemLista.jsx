import React, { useState } from "react";

function ItemLista({produto, funcao}){

    const [status, setStatus] = useState('');

    const ID = produto.id;

    async function removerProduto() {
        try{// passa o id pela url
            const resposta = await fetch(`http://localhost:3000/cadastro/remover/${ID}`, {
                method:'DELETE',
            });

            if(!resposta.ok){
                throw new Error(`Erro no sistema: ${resposta.status} `);
            }

            const data = await resposta.json();
            setStatus(data.message);
    
        } catch(err){
            console.log(err)
        }
        funcao();
    };


    return(
        <li style={{display:'flex', justifyContent:'space-between', alignItems:'center', width:'400px', fontWeight:'bold', fontSize:'1.2em'}} >
            <p>Nome: {produto.name} </p>
            <p>Preço: R$ {Number(produto.price).toFixed(2)} </p>
            <button onClick={removerProduto} >Excluir</button>
        </li>
    );
};

export default ItemLista;