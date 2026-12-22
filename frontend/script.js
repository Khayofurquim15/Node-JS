const title = document.querySelector('h1');
const button = document.querySelector('button');


button.addEventListener('click', async ()=> {
    try { // faz o pedido ao endereço
        const resposta = await fetch('http://localhost:3000/message');

        if(!resposta.ok){ // se a resposta não estiver OK, para e mostra o erro
            throw new Error(`Erro do Servidor: ${resposta.status} `)
        }

        // pega a resposta e converte para objeto js
        const data = await resposta.json();
        title.textContent = data.message; // mostra a resposta no conteudo do h1
        
    } catch (error) { // se qualquer coisa der errado para e mostra os erros
        console.log(error)
        title.textContent = 'ERROR NO SERVIDOR'
    }
});
