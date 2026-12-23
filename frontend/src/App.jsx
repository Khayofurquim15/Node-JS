import { useState } from 'react';
import './App.css'
import Formulario from './components/formulario';
import { useEffect } from 'react';

function App() {

  const [message, setMessage] = useState('Esse é o Frontend!');


  async function verMensagem() {

    try {
      const resposta = await fetch('http://localhost:3000/message');

      if(!resposta.ok){
        throw new Error(`Erro no servidor: ${resposta.status} `);
      }
      const data = await resposta.json();
      setMessage(data.message);
      
    } catch (erro) {
      console.log('erro no sistema...', erro)
      setMessage('Erro no Sistema!')
    };
  };


  const [listaProdutos, setListaProdutos] = useState([]);
  const [loadMessage, setLoadMessage] = useState('Carregando produtos...')

  async function pegarLista() {

    try {
      const resposta = await fetch('http://localhost:3000/cadastro/pegar');

      if(!resposta.ok){
        throw new Error(`Erro ao pegar a lista: ${resposta.status} `);
      }

      const data = await resposta.json();

      setListaProdutos(Array.isArray(data) ? data: []);
      
      
    } catch (error) {
      console.log(error)
      setLoadMessage('Erro ao carregar lista...')
    };
  };

  useEffect(()=> {
    pegarLista();
  }, []); 

  console.log(listaProdutos)
  return (
    <div>
      <h1>{message}</h1>

      <button onClick={verMensagem} >
        Ver Mensagem
      </button>

      <Formulario />

      <div>
        <h2>Lista de Produtos</h2>

        <p> {loadMessage} </p>
        <ul>
          {listaProdutos.map((item)=> (
            <li key={item.id} >
              {item.name}
              {Number(item.price).toFixed(2)}
            </li>
          ))}
        </ul>

      </div>

    </div>
  );
};

export default App;
