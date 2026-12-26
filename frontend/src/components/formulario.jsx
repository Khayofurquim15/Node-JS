import React, { useState } from "react";

function Formulario({funcao}){

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [desc, setDesc] = useState('');
    const [status, setStatus] = useState('');

    async function pegarForm(evento){
        evento.preventDefault();
        setStatus('Enviando...');
        
        try {
            const resposta = await fetch('http://localhost:3000/produtos/cadastro', {
                method: 'POST', // metodo http utilizado
                headers: {
                    'Content-Type': 'application/json', // o tipo de arquivo que vai passar
                },
                body: JSON.stringify({ // passa as informações em JSON pro body
                    name,
                    price: Number(price),
                    desc,
                }),
            });
            
            if(!resposta.ok){
                throw new Error(`Erro no cadastro: ${resposta.status} `);
            }

            const data = await resposta.json();
            setStatus(data.message);
            
            setName('');
            setPrice('');
            setDesc('');

        } catch (error) {
            console.log(error)
            setStatus('Erro ao cadastrar produto...')
        }
        funcao();
    };

    return(
        <form onSubmit={pegarForm} style={{display:'flex', flexFlow:'column', gap:'20px', width:'400px'}} >
            <h2>Adicionar Produto</h2>

            <input style={{padding:'10px'}}
                type="text"
                placeholder="Nome do produto..."
                required
                onChange={(e)=> setName(e.target.value)}
                value={name}
                id="name"
            />

            <input style={{padding:'10px'}}
                type="number"
                placeholder="Preço do produto..."
                required
                step={0.01}
                onChange={(e)=> setPrice(e.target.value)}
                value={price}
                id="price"
            />

            <input style={{padding:'10px'}}
                type="text"
                placeholder="Descrição do produto..."
                required
                onChange={(e)=> setDesc(e.target.value)}
                maxLength={40}
                value={desc}
                id="desc"
             />

            <button type="submit" style={{padding:'10px'}} >
                Adicionar Produto
            </button>

            {status && <p>{status}</p> } 
        </form>
    );
};

export default Formulario;