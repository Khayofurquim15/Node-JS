import { useState } from 'react';
import './App.css'
import Formulario from './components/formulario';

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

  return (
    <div>
      <h1>{message}</h1>

      <button onClick={verMensagem} >
        Ver Mensagem
      </button>

      <Formulario />
    </div>
  );
};

export default App;
