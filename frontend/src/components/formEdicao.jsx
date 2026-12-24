import React, { useState } from "react";

function FormEdicao({produto, aoCancelar, funcao}){

    const [newName, setNewName] = useState(produto.name);
    const [newPrice, setNewPrice] = useState(produto.price);

    const ID = produto.id;

    async function HandleSubmit(evento){
        evento.preventDefault();

        try {
            const resposta = await fetch(`http://localhost:3000/cadastro/editar/${ID}`, {
                method:'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body:JSON.stringify({
                    newName,
                    newPrice,
                }),
            });
            
            if(!resposta.ok){
                throw new Error(`Erro ao editar produto: ${resposta.status} `);
            }

            const data = await resposta.json();
            console.log(data.message);
            
        } catch (error) {
            console.log(error);
        }

        funcao();
        aoCancelar(); 
    }

    return(
        <form onSubmit={HandleSubmit} >
            <h2>Editar Produto</h2>

            <input
                type="text"
                defaultValue={produto.name}
                onChange={(e)=> setNewName(e.target.value)}
                id="newName"
            />

            <input
                type="number"
                defaultValue={produto.price}
                step={0.01}
                onChange={(e)=> setNewPrice(e.target.value)}
                id="newPrice"
            />

            <button onClick={aoCancelar} >Cancelar</button>
            <button type="submit" >Editar</button>
        </form>
    );
};

export default FormEdicao;