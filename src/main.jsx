import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

/*
  HashRouter x BrowserRouter:
  - BrowserRouter usa URLs "limpas" (/projetos), mas exige configuração
    no servidor para funcionar ao dar reload numa rota interna.
  - HashRouter usa /#/projetos — funciona em qualquer hospedagem estática
    (GitHub Pages, por exemplo) sem configuração extra.
  Por isso escolhemos o HashRouter: o projeto é publicado como site
  estático e precisa funcionar em qualquer lugar.
*/
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
)
