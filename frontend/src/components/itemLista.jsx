import React, { useState } from "react";
import { Link } from "react-router";

function ItemLista({produto, funcao, editar}){

    const ID = produto.id;

    async function removerProduto() {
        try{// passa o id pela url
            const resposta = await fetch(`http://localhost:3000/produtos/remover/${ID}`, {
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
            <p>Preço: {Number(produto.price).toLocaleString('pt-BR', {style:'currency', currency:'BRL'})} </p>
            
            <button onClick={removerProduto} >Excluir</button>
            <button onClick={()=> editar(produto)} >Editar</button>

            <Link to={`/produto/${produto.id}`} >Detalhes</Link>
        </li>
    );
};

export default ItemLista;