import React from "react";
import { Link, useParams } from "react-router";

function ProdutoRoute(){
    const { id } = useParams();

    return(
        <div>
            <h1>Essa é a rota de produto</h1>
            <p>Id do produto: {id} </p>

            <Link to={"/"} >Voltar ao Home</Link>
        </div>
    );
};

export default ProdutoRoute;