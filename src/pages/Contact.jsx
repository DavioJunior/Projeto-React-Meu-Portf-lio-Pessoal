import { contato } from '../data/portfolio.js'
import SectionHeading from '../components/SectionHeading.jsx'

export default function Contact() {
  const anoAtual = new Date().getFullYear()

  return (
    <main className="page">
      <SectionHeading
        numero="06"
        rotulo="Contato"
        titulo="Vamos conversar"
        descricao="Estou disponível para oportunidades, projetos ou apenas bater um papo."
      />

      <div className="contato-conteudo">
        <div className="contato__texto">
          <p className="contato__chamada">{contato.chamada}</p>
          <p className="contato__descricao">{contato.texto}</p>

          <ul className="contato__dados">
            <li className="contato__item">
              <span className="contato__rotulo">E-mail</span>
              <a href={`mailto:${contato.email}`}>{contato.email}</a>
            </li>
            <li className="contato__item">
              <span className="contato__rotulo">Ano</span>
              <span>{anoAtual}</span>
            </li>
          </ul>
        </div>

        <div className="contato__redes">
          <ul className="contato__links">
            {contato.links.map((link, indice) => (
              <li key={indice}>
                <a
                  className="contato__link btn btn--acentuado"
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.icone} {link.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  )
}
