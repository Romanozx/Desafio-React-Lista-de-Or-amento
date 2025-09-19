import React, { useState } from 'react';
import './App.css'; 

function App() {

  const [descricao, setDescricao] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [valorUnitario, setValorUnitario] = useState('');

 
  const [listaOrcamento, setListaOrcamento] = useState([]);

   
  const adicionarItem = (event) => {
    
    event.preventDefault();

    
    if (!descricao || !quantidade || !valorUnitario) {
      alert('Por favor, preencha todos os campos.');
      return; 
    }


    const qtd = parseInt(quantidade);
    const valUnit = parseFloat(valorUnitario.replace(',', '.'));

    const valorTotalItem = qtd * valUnit;

    const novoItem = {
      id: Date.now(), 
      descricao: descricao,
      quantidade: qtd,
      valorUnitario: valUnit,
      valorTotal: valorTotalItem,
    };

    setListaOrcamento([...listaOrcamento, novoItem]);

    setDescricao('');
    setQuantidade('');
    setValorUnitario('');
  };


 
  const totalGeral = listaOrcamento.reduce(
    (acumulador, item) => acumulador + item.valorTotal,
    0
  );

  
  return (
    <div className="container">
      <header>
        <h1> Lista de Orçamento</h1>
      </header>

      <main>
        <form onSubmit={adicionarItem} className="form-orcamento">
          <div className="input-group">
            <label htmlFor="descricao">Descrição: </label>
            <input
              type="text"
              id="descricao"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Ex: Placa de Vídeo RTX 3080"
            />
          </div>

          <div className="input-group">
            <label htmlFor="quantidade">Quantidade: </label>
            <input
              type="number"
              id="quantidade"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              placeholder="Ex: 2"
              min="1"
            />
          </div>

          <div className="input-group">
            <label htmlFor="valorUnitario">Valor Unitário (R$) </label>
            <input
              type="text"
              id="valorUnitario"
              value={valorUnitario}
              onChange={(e) => setValorUnitario(e.target.value)}
              placeholder="Ex: 850,50"
            />
          </div>

          <button type="submit">Adicionar</button>
        </form>

        <section className="lista-container">
          <h2>Itens do Orçamento</h2>
          {listaOrcamento.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>|Descrição|</th>
                  <th>|Quantidade|</th>
                  <th>|Valor Unitário|</th>
                  <th>|Valor Total|</th>
                </tr>
              </thead>
              <tbody>

                {listaOrcamento.map((item) => (
                  <tr key={item.id}>
                    <td>{item.descricao}</td>
                    <td>{item.quantidade}</td>

                    <td>
                      {item.valorUnitario.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </td>
                    <td>
                      {item.valorTotal.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>Nenhum item adicionado ao orçamento ainda chara</p>
          )}
        </section>

        {listaOrcamento.length > 0 && (
          <footer className="total-geral">
            <h3>
              Total a Pagar: {' '}
              <span>
                {totalGeral.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}
              </span>
            </h3>
          </footer>
        )}
      </main>
    </div>
  );
}

export default App;