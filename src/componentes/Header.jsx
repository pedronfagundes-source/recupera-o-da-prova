function Header() {
    return (
      <header className="topo">
        <a className="marca" href="#inicio">
          <span className="marca-icone">⚛</span>
          <span>React em <strong>Prática</strong></span>
        </a>
  
        <nav>
          <a href="#conteudos">Conteúdos</a>
          <a href="#duvidas">Minhas dúvidas</a>
        </nav>
      </header>
    );
  }
  
  export default Header;