import React from "react";

function ItemLista({produto}){
    return(
        <li>
            <p>Nome: {produto.name} </p>
            <p>Preço: {Number(produto.price).toFixed(2)} </p>
        </li>
    );
};

export default ItemLista;