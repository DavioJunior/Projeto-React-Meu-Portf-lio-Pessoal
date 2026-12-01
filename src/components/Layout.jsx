import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

export default function Layout({ tema, aoAlternarTema }) {
  const { pathname } = useLocation()

  // Ao trocar de rota, volta a página para o topo.
  // Sem isso, o navegador mantém a posição de scroll da página anterior.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Navbar tema={tema} aoAlternarTema={aoAlternarTema} />
      <main className="layout__conteudo">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}