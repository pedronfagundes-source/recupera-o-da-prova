function Progasso({ total, revisados }) {
    const porcentagem = (revisados / total) * 100;
  
    return (
      <section className="progresso painel">
        <div className="progresso-topo">
          <div>
            <span className="etiqueta">SEU APRENDIZADO</span>
            <h2>Seu progresso</h2>
            <p>Marque os assuntos que você já revisou.</p>
          </div>
  
          <strong className="contador">
            {revisados}<span>/{total}</span>
          </strong>
        </div>
  
        <div className="barra-fundo">
          <div
            className="barra-preenchida"
            style={{ width: `${porcentagem}%` }}
          />
        </div>
  
        <span className="texto-progresso">
          {Math.round(porcentagem)}% concluído
        </span>
      </section>
    );
  }
  
  export default Progasso;