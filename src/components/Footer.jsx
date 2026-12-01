import { NavLink } from 'react-router-dom'

export default function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__frase">
          Feito com <span className="footer__destaque">React</span> e Vite.
        </p>

        <nav className="footer__links">
          <NavLink to="/projetos">Projetos</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
          <NavLink to="/contato">Contato</NavLink>
        </nav>

        <p className="footer__ano">© {ano} — Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}