import { useState } from 'react';
import './App.css'
import Formulario from '../components/formulario';
import { useEffect } from 'react';
import ItemLista from '../components/itemLista';
import FormEdicao from '../components/formEdicao';

function App() {

  const [message, setMessage] = useState('Esse é o Frontend!');
  const [produtoEdicao, setProdutoEdicao] = useState(null);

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
  const [loadMessage, setLoadMessage] = useState('');

  async function pegarLista() {
    setLoadMessage('Carregando Produtos...');
    
    try {
      const resposta = await fetch('http://localhost:3000/produtos/pegar');

      if(!resposta.ok){
        throw new Error(`Erro ao pegar a lista: ${resposta.status} `);
      }

      const data = await resposta.json();

      // verifica se dado é um array
      setListaProdutos(Array.isArray(data) ? data: []);
      
     setLoadMessage('');
    } catch (error) {
      console.log(error)
      setLoadMessage('Erro ao carregar lista...')
    };
  };

  useEffect(()=> {
    pegarLista();
  }, []); 

  return (
    <div>
      <h1>{message}</h1>

      <button onClick={verMensagem} >
        Ver Mensagem
      </button>

      <Formulario funcao={pegarLista} />

      <div>
        <h2>Lista de Produtos</h2>

        {loadMessage && <p>{loadMessage}</p> }

        <ul>
          {listaProdutos.map((item)=> (
            <ItemLista
              key={item.id}
              produto={item}
              funcao={pegarLista} 
              editar={setProdutoEdicao}
            />
          ))}
        </ul>

      </div>

          {produtoEdicao && (
            <FormEdicao
              produto={produtoEdicao}
              aoCancelar={()=> setProdutoEdicao(null)}
              funcao={pegarLista}
          />)}
          
    </div>
  );
};

export default App;
