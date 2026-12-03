import { useState } from 'react';

function ListaDuvidas() {
  const [texto, setTexto] = useState('');
  const [duvidas, setDuvidas] = useState([]);
  const [mensagem, setMensagem] = useState('');

  function adicionarDuvida(evento) {
    evento.preventDefault();

    const duvidaLimpa = texto.trim();

    if (!duvidaLimpa) {
      setMensagem('Digite uma dúvida antes de adicionar.');
      return;
    }

    setDuvidas((anteriores) => [
      ...anteriores,
      {
        id: crypto.randomUUID(),
        texto: duvidaLimpa
      }
    ]);

    setTexto('');
    setMensagem('Dúvida adicionada!');
  }

  function removerDuvida(id) {
    setDuvidas((anteriores) =>
      anteriores.filter((duvida) => duvida.id !== id)
    );
  }

  return (
    <section className="duvidas painel" id="duvidas">

      <div className="secao-intro">
        <span className="etiqueta">ANOTE E CONTINUE APRENDENDO</span>
        <h2>Minhas dúvidas</h2>
        <p>
          Registre o que você quer pesquisar ou perguntar ao professor.
        </p>
      </div>

      <form className="form-duvida" onSubmit={adicionarDuvida}>

        <label htmlFor="campo-duvida">
          Qual é a sua dúvida?
        </label>

        <div className="campo-linha">
          <input
            id="campo-duvida"
            type="text"
            value={texto}
            onChange={(evento) => {
              setTexto(evento.target.value);
              setMensagem('');
            }}
            placeholder="Ex.: Como funcionam as props?"
          />

          <button className="botao-principal" type="submit">
            Adicionar
          </button>
        </div>

        {mensagem && (
          <p className="mensagem-form">{mensagem}</p>
        )}

      </form>

      <div className="lista-duvidas">

        <h3>
          Dúvidas cadastradas
          <span>{duvidas.length}</span>
        </h3>

        {duvidas.length === 0 ? (
          <p className="estado-vazio">
            Você ainda não cadastrou dúvidas.
          </p>
        ) : (
          <ul>
            {duvidas.map((duvida) => (
              <li key={duvida.id}>
                <span>{duvida.texto}</span>

                <button
                  type="button"
                  className="remover-duvida"
                  onClick={() => removerDuvida(duvida.id)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

      </div>
    </section>
  );
}

export default ListaDuvidas;