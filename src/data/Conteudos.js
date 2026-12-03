export const conteudos = [
    {
      id: 1,
      numero: '01',
      titulo: 'Git e GitHub',
      categoria: 'Ferramentas',
      explicacao: 'Git é um sistema de controle de versão que acompanha as mudanças dos arquivos. GitHub é uma plataforma online para guardar e compartilhar repositórios.',
      exemplo: 'git add . prepara os arquivos, git commit registra as mudanças e git push envia os commits para o GitHub.',
      erro: 'Erro comum: pensar que git commit envia o código para o GitHub.',
      correcao: 'Correção: commit registra as mudanças localmente. Para enviar ao GitHub usamos git push. Uma branch permite trabalhar em uma linha separada.'
    },
  
    {
      id: 2,
      numero: '02',
      titulo: 'Node.js e npm',
      categoria: 'Ambiente',
      explicacao: 'Node.js permite executar JavaScript fora do navegador. npm é o gerenciador de pacotes usado para instalar bibliotecas e executar comandos.',
      exemplo: 'npm install instala as dependências e npm run dev inicia o servidor de desenvolvimento.',
      erro: 'Erro comum: pensar que Node.js e npm são a mesma coisa.',
      correcao: 'Correção: Node.js é o ambiente de execução. npm é a ferramenta de gerenciamento de pacotes.'
    },
  
    {
      id: 3,
      numero: '03',
      titulo: 'React e JSX',
      categoria: 'Interface',
      explicacao: 'React é uma biblioteca JavaScript usada para construir interfaces. JSX permite escrever uma estrutura parecida com HTML dentro do JavaScript.',
      exemplo: 'const nome = "Ana"; Depois podemos escrever <h1>Olá, {nome}!</h1>.',
      erro: 'Erro comum: escrever uma expressão JavaScript no JSX sem utilizar chaves.',
      correcao: 'Correção: utilize { } para inserir expressões JavaScript dentro do JSX.'
    },
  
    {
      id: 4,
      numero: '04',
      titulo: 'Componentes e props',
      categoria: 'Estrutura',
      explicacao: 'Componentes são funções que retornam JSX. Props são informações recebidas por um componente, permitindo reutilizar o mesmo código.',
      exemplo: 'function Card({ titulo }) { return <h2>{titulo}</h2>; }. Podemos usar <Card titulo="React" />.',
      erro: 'Erro comum: criar componentes com nomes iniciados em letras minúsculas.',
      correcao: 'Correção: os componentes React devem começar com letra maiúscula e utilizar corretamente as props recebidas.'
    },
  
    {
      id: 5,
      numero: '05',
      titulo: 'Estado e Hooks',
      categoria: 'Interatividade',
      explicacao: 'Estado é um dado que pode mudar durante o uso da aplicação. O useState cria um estado e uma função para atualizá-lo.',
      exemplo: 'const [contador, setContador] = useState(0);. Para somar um: setContador(valor => valor + 1).',
      erro: 'Erro comum: alterar diretamente uma variável de estado.',
      correcao: 'Correção: utilize a função setter para atualizar o estado. Declare Hooks no início do componente, fora de condições e laços.'
    },
  
    {
      id: 6,
      numero: '06',
      titulo: 'Eventos e validação',
      categoria: 'Interatividade',
      explicacao: 'Eventos permitem responder às ações do usuário, como cliques e digitação. onClick e onChange são exemplos. trim() remove espaços do começo e do fim de uma string.',
      exemplo: 'Um botão pode utilizar onClick={salvar}. Para validar um texto, verificamos texto.trim() antes de cadastrar.',
      erro: 'Erro comum: utilizar onClick={salvar()} e executar a função durante a renderização.',
      correcao: 'Correção: passe a função como referência com onClick={salvar}. Assim, ela será executada quando houver um clique.'
    },
  
    {
      id: 7,
      numero: '07',
      titulo: 'Listas e imutabilidade',
      categoria: 'JavaScript',
      explicacao: 'map() percorre um array e cria outro array. Ao renderizar listas no React, usamos key estável. Imutabilidade significa não alterar diretamente o estado anterior.',
      exemplo: 'itens.map(item => <li key={item.id}>{item.nome}</li>). Para adicionar: setItens(anteriores => [...anteriores, novoItem]).',
      erro: 'Erro comum: utilizar push() diretamente no array do estado ou esquecer a key.',
      correcao: 'Correção: crie um novo array usando spread, filter() ou map(). Utilize uma identificação estável na propriedade key.'
    },
  
    {
      id: 8,
      numero: '08',
      titulo: 'Arquitetura web',
      categoria: 'Conceitos web',
      explicacao: 'Frontend é a parte visual da aplicação. Backend processa dados no servidor. API permite comunicação entre sistemas. localStorage guarda dados no navegador. SPA atualiza partes da página sem recarregar o documento inteiro. PWA adiciona recursos para uma experiência semelhante a um aplicativo.',
      exemplo: 'Um frontend React pode buscar produtos em uma API e guardar uma preferência visual no localStorage.',
      erro: 'Erro comum: pensar que toda SPA é automaticamente uma PWA.',
      correcao: 'Correção: SPA descreve a navegação da aplicação. PWA possui recursos adicionais, como instalação e suporte offline.'
    }
  ];