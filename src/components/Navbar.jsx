import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { para: '/', texto: 'Início', end: true },
  { para: '/projetos', texto: 'Projetos', end: false },
  { para: '/sobre', texto: 'Sobre', end: false },
  { para: '/contato', texto: 'Contato', end: false },
]

export default function Navbar({ tema, aoAlternarTema }) {
  const [menuAberto, setMenuAberto] = useState(false)

  function fecharMenu() {
    setMenuAberto(false)
  }

  function alternarMenu() {
    setMenuAberto((aberto) => !aberto)
  }

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__marca" onClick={fecharMenu}>
          <span className="navbar__marca-ponto" aria-hidden="true" />
          Portfólio
        </NavLink>

        {/* Botão de menu: só aparece no mobile (CSS controla o ocultamento) */}
        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuAberto}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={alternarMenu}
        >
          <span className="navbar__icone-menu" aria-hidden="true">
            {menuAberto ? '✕' : '☰'}
          </span>
        </button>

        <nav className={`navbar__links ${menuAberto ? 'is-aberto' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.para}
              to={link.para}
              end={link.end}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'is-ativo' : ''}`
              }
              onClick={fecharMenu}
            >
              {link.texto}
            </NavLink>
          ))}
        </nav>

        <ThemeToggle tema={tema} aoAlternar={aoAlternarTema} />
      </div>
    </header>
  )
}
