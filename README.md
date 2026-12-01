# Portfólio Pessoal — React + Vite

Portfólio pessoal desenvolvido com **React + Vite**, usando componentes,
props, `useState` e React Router (desafio extra).

## ✨ O que o projeto tem

- **Apresentação pessoal** — nome, descrição curta e foto de perfil.
- **Habilidades** — tecnologias agrupadas por área, com barras de progresso.
- **Sobre mim** — interesses, objetivos e linha do tempo.
- **Projetos** — cards com detalhes expansíveis e filtro por categoria.
- **Contato** — e-mail e redes sociais.
- **Tema claro/escuro** — alternável e salvo no navegador.
- **Menu mobile** — abre e fecha com `useState`.
- **React Router** — 4 páginas: Início, Projetos, Sobre e Contato.

## 🧱 Estrutura de pastas

```
portfolio/
├── public/
│   └── foto-perfil.svg        # sua foto (substitua por foto sua)
├── src/
│   ├── components/            # componentes reutilizáveis
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx         # moldura: Navbar + Outlet + Footer
│   │   ├── Navbar.jsx         # menu + useState do menu mobile
│   │   ├── ProfileCard.jsx    # apresentação (hero)
│   │   ├── ProjectCard.jsx    # card de projeto + useState dos detalhes
│   │   ├── SectionHeading.jsx # título de seção (props)
│   │   ├── SkillCard.jsx      # grupo de habilidades (props)
│   │   ├── Tag.jsx            # etiqueta genérica (props)
│   │   └── ThemeToggle.jsx    # botão claro/escuro
│   ├── data/
│   │   └── portfolio.js       # TODO o seu conteúdo fica aqui
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   └── Projects.jsx       # filtro com useState
│   ├── App.jsx                # rotas + estado do tema
│   ├── index.css              # toda a estilização
│   └── main.jsx               # ponto de entrada (HashRouter)
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (geralmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## 🎨 Como personalizar (seu nome, foto e textos)

**Um único arquivo concentra todo o conteúdo:** `src/data/portfolio.js`.

1. Troque `nome`, `funcao`, `descricao`, `local` e `email`.
2. Coloque sua foto em `public/` (ex.: `public/minha-foto.jpg`) e
   atualize `foto: '/minha-foto.jpg'` no mesmo arquivo.
3. Edite as listas `habilidades`, `projetos`, `sobre` e `contato`.

As cores ficam nas variáveis do topo do `src/index.css` (bloco `:root`).

## 🧠 Decisões técnicas (para você explicar na avaliação)

| Decisão | Por quê |
| --- | --- |
| `HashRouter` em vez de `BrowserRouter` | Funciona em qualquer hospedagem estática (GitHub Pages) sem configurar redirecionamento no servidor. |
| Dados centralizados em `src/data/portfolio.js` | Separa conteúdo de apresentação; fácil de editar e de reutilizar. |
| `Layout` com `<Outlet />` | Evita repetir Navbar e Footer em todas as páginas. |
| `useState` no filtro de projetos | A lista exibida é derivada do estado — React re-renderiza sozinho. |
| `useState` no menu mobile e no tema | Dois estados simples e independentes, fáceis de raciocinar. |
| `props` em `SectionHeading`, `Tag`, `SkillCard`, `ProjectCard` | Componentes genéricos que recebem dados e se adaptam. |
| CSS com variáveis + `[data-theme='dark']` | Trocar de tema virou trocar variáveis, sem duplicar regras. |
| Animação de altura com `grid-template-rows: 0fr → 1fr` | Expande o card sem precisar medir altura em JavaScript. |

## 📦 Publicar no GitHub

```bash
git init
git add .
git commit -m "Portfólio pessoal em React + Vite"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPO.git
git push -u origin main
```

Depois, copie o link do repositório e envie na questão do GrupoAu.