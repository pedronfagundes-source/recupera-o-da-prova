import { useState } from 'react';

import Header from './componentes/Header';
import Progresso from './componentes/Progasso';
import CardConceito from './componentes/CardConceito';
import ListaDuvidas from './componentes/ListaDuvidas';

import { conteudos } from './data/conteudos';

function App() {
  const [revisados, setRevisados] = useState([]);

  function alternarRevisao(id) {
    setRevisados((anteriores) =>
      anteriores.includes(id)
        ? anteriores.filter((itemId) => itemId !== id)
        : [...anteriores, id]
    );
  }

  return (
    <>
      <Header />

      <main id="inicio">

        <section className="hero">
          <div className="hero-conteudo">

            <span className="etiqueta etiqueta-clara">
              GUIA DE ESTUDOS • DESENVOLVIMENTO WEB
            </span>

            <h1>
              Aprenda React.
              <br />
              <span>Pratique de verdade.</span>
            </h1>

            <p>
              Um guia direto ao ponto para revisar conceitos fundamentais,
              entender exemplos e acompanhar sua evolução.
            </p>

            <a className="botao-hero" href="#conteudos">
              Começar a estudar →
            </a>

          </div>

          <div className="hero-decoracao">
            <div className="orb orb-um">⚛</div>
            <div className="orb orb-dois">{'{ }'}</div>
            <div className="orb orb-tres">&lt;/&gt;</div>
          </div>
        </section>

        <div className="conteiner">

          <Progresso
            total={conteudos.length}
            revisados={revisados.length}
          />

          <section className="secao-conteudos" id="conteudos">

            <div className="secao-intro">
              <span className="etiqueta">
                TRILHA DE APRENDIZADO
              </span>

              <h2>O que você vai revisar?</h2>

              <p>
                Oito assuntos essenciais para desenvolver aplicações web com React.
              </p>
            </div>

            <div className="grade-cards">

              {conteudos.map((conteudo) => (
                <CardConceito
                  key={conteudo.id}
                  conteudo={conteudo}
                  revisado={revisados.includes(conteudo.id)}
                  aoAlternar={() => alternarRevisao(conteudo.id)}
                />
              ))}

            </div>
          </section>

          <ListaDuvidas />

        </div>
      </main>

      <footer className="rodape">
        <span className="rodape-marca">
          ⚛ React em Prática
        </span>

        <p>
          Guia Interativo • Projeto desenvolvido com React
        </p>
      </footer>
    </>
  );
}

export default App;