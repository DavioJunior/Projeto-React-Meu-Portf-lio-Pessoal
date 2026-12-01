/* =========================================================
   DADOS DO PORTFÓLIO
   ---------------------------------------------------------
   Todo o conteúdo pessoal fica centralizado aqui.
   Para personalizar o site, edite apenas este arquivo —
   os componentes recebem esses dados por props/import.
   ========================================================= */

export const perfil = {
  nome: 'Davio L. P. Junior',
  funcao: 'Estudante de Desenvolvimento Web em formação',
  // Caminho da foto. Coloque a sua imagem na pasta "public/"
  // e atualize o caminho abaixo (ex.: '/minha-foto.jpg').
  foto: '/foto-perfil.svg',
  saudacao: 'Olá, eu sou',
  descricao:
    'Estudante de desenvolvimento web apaixonado por transformar ideias em interfaces claras e funcionais. Estou aprendendo React, JavaScript e boas práticas de CSS, com o objetivo de virar um desenvolvedor front-end.',
  local: 'São José do Rio Preto',
  disponivel: true,
}

// Cada grupo reúne tecnologias por área.
// "nivel" é opcional e vai de 0 a 100 — usado na barra de progresso.
export const habilidades = [
  {
    categoria: 'Front-end',
    icone: '◐',
    itens: [
      { nome: 'HTML5', nivel: 85 },
      { nome: 'CSS3', nivel: 80 },
      { nome: 'JavaScript', nivel: 75 },
      { nome: 'React', nivel: 65 },
    ],
  },
  {
    categoria: 'Ferramentas',
    icone: '◈',
    itens: [
      { nome: 'Git', nivel: 70 },
      { nome: 'GitHub', nivel: 70 },
      { nome: 'Vite', nivel: 65 },
      { nome: 'VS Code', nivel: 85 },
    ],
  },
  {
    categoria: 'Aprendendo',
    icone: '◇',
    itens: [
      { nome: 'TypeScript', nivel: 35 },
      { nome: 'React Router', nivel: 45 },
      { nome: 'APIs REST', nivel: 40 },
      { nome: 'Node.js', nivel: 30 },
    ],
  },
]

export const sobre = {
  titulo: 'Sobre mim',
  paragrafos: [
    'Comecei na programação pelo interesse em entender como as coisas funcionam por dentro. Hoje, meu foco é o desenvolvimento front-end: gosto da parte visual, mas principalmente de como ela conversa com a lógica.',
    'Meu objetivo é evoluir como desenvolvedor(a) full-stack, trabalhando em equipe e participando de projetos reais que tenham impacto em quem usa o produto.',
  ],
  interesses: [
    'Design de interfaces',
    'Acessibilidade web',
    'Código aberto',
    'Games',
    'Fotografia',
  ],
  linhaDoTempo: [
    {
      ano: '2025',
      titulo: 'Início no desenvolvimento web',
      descricao: 'Primeiros contatos com HTML, CSS e lógica de programação.',
    },
    {
      ano: '2026',
      titulo: 'React e Vite',
      descricao:
        'Estudo de componentes, props, estado e criação de SPA com React Router.',
    },
    {
      ano: 'Próximo passo',
      titulo: 'Full-stack',
      descricao: 'Aprofundar back-end com Node.js e bancos de dados.',
    },
  ],
}

export const projetos = [
  {
    id: 1,
    titulo: 'Este portfólio',
    categoria: 'React',
    ano: '2026',
    resumo:
      'Aplicação single-page construída com React + Vite, organizada em componentes reutilizáveis.',
    descricao:
      'O próprio site que você está vendo. Usa React Router para navegação entre páginas, props para compartilhar dados entre componentes e useState para controlar filtros, menu mobile e tema claro/escuro.',
    tecnologias: ['React', 'Vite', 'CSS', 'React Router'],
    destaque: true,
    link: '',
  },
  {
    id: 2,
    titulo: 'Lista de tarefas',
    categoria: 'JavaScript',
    ano: '2026',
    resumo:
      'Aplicação de to-do list com adicionar, concluir e remover tarefas.',
    descricao:
      'Exercício para praticar manipulação de arrays, eventos e renderização dinâmica. As tarefas são mantidas em estado e a interface atualiza automaticamente a cada mudança.',
    tecnologias: ['JavaScript', 'HTML', 'CSS'],
    destaque: true,
    link: '',
  },
  {
    id: 3,
    titulo: 'Landing page responsiva',
    categoria: 'CSS',
    ano: '2025',
    resumo:
      'Página de apresentação de produto com layout flexível e design adaptável.',
    descricao:
      'Projeto de estudo focado em CSS Grid, Flexbox e media queries. A página se reorganiza em telas pequenas sem quebrar o conteúdo.',
    tecnologias: ['HTML', 'CSS', 'Responsividade'],
    destaque: false,
    link: '',
  },
  {
    id: 4,
    titulo: 'Calculadora de IMC',
    categoria: 'JavaScript',
    ano: '2025',
    resumo: 'Calculadora que recebe peso e altura e devolve o resultado com faixa de classificação.',
    descricao:
      'Primeiro projeto com lógica de programação aplicada a formulários. Valida as entradas e exibe o resultado em tempo real.',
    tecnologias: ['JavaScript', 'DOM', 'Formulários'],
    destaque: false,
    link: '',
  },
]

export const contato = {
  chamada: 'Vamos conversar',
  texto:
    'Estou aberto(a) a oportunidades de estágio, projetos em equipe ou qualquer conversa sobre desenvolvimento. Me mande uma mensagem — respondo rápido.',
  email: 'daviorjunior302010@gmail.com',
  links: [
    { rotulo: 'GitHub', url: 'https://github.com/seu-usuario', icone: '↗' },
    { rotulo: 'LinkedIn', url: 'https://linkedin.com/in/seu-usuario', icone: '↗' },
  ],
}
