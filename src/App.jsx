import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

// Lê o tema salvo no navegador. Se nunca foi salvo, começa no claro.
function temaInicial() {
  const salvo = localStorage.getItem('tema')
  return salvo === 'dark' ? 'dark' : 'light'
}

export default function App() {
  // useState controla qual tema está ativo.
  const [tema, setTema] = useState(temaInicial)

  // useEffect aplica o tema no <html> e salva a escolha.
  // Assim o CSS consegue reagir via seletor [data-theme='dark'].
  useEffect(() => {
    document.documentElement.dataset.theme = tema
    localStorage.setItem('tema', tema)
  }, [tema])

  function alternarTema() {
    setTema((atual) => (atual === 'light' ? 'dark' : 'light'))
  }

  return (
    <Routes>
      {/* Layout é a "moldura" comum: Navbar + conteúdo + Footer.
          O <Outlet /> dentro dele é onde cada página é renderizada. */}
      <Route element={<Layout tema={tema} aoAlternarTema={alternarTema} />}>
        <Route path="/" element={<Home />} />
        <Route path="/projetos" element={<Projects />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/contato" element={<Contact />} />
        {/* Rota coringa: qualquer URL inválida volta para a Home */}
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
