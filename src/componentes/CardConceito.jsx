function CardConceito({ conteudo, revisado, aoAlternar }) {
    return (
      <article className={`card-conceito ${revisado ? 'card-revisado' : ''}`}>
  
        <div className="card-cabecalho">
          <span className="numero-card">{conteudo.numero}</span>
          <span className="categoria">{conteudo.categoria}</span>
        </div>
  
        <h3>{conteudo.titulo}</h3>
  
        <p className="explicacao">
          {conteudo.explicacao}
        </p>
  
        <div className="exemplo-bloco">
          <strong>Exemplo prático</strong>
          <p>{conteudo.exemplo}</p>
        </div>
  
        <div className="erro-bloco">
          <strong>⚠ Erro comum</strong>
          <p>{conteudo.erro}</p>
  
          <strong className="ajuste-titulo">Como corrigir</strong>
          <p>{conteudo.correcao}</p>
        </div>
  
        <button
          className={`botao-revisao ${revisado ? 'marcado' : ''}`}
          onClick={aoAlternar}
          type="button"
        >
          {revisado ? '✓ Revisado' : 'Marcar como revisado'}
        </button>
  
      </article>
    );
  }
  
  export default CardConceito;