import { useState } from 'react'
import Tag from './Tag.jsx'

/* Card de projeto.
   Props:
   - projeto: objeto do projeto (vem de src/data/portfolio.js)
   - indice: posição na lista, usada só para exibir "01", "02"...

   O estado "expandido" controla se os detalhes aparecem.
   Cada card tem o seu próprio estado — são independentes. */
export default function ProjectCard({ projeto, indice }) {
  const [expandido, setExpandido] = useState(false)

  return (
    <article className={`project ${expandido ? 'is-aberto' : ''}`}>
      <div className="project__topo">
        <span className="project__indice">
          {String(indice + 1).padStart(2, '0')}
        </span>

        <div className="project__tags">
          <Tag>{projeto.categoria}</Tag>
          <Tag>{projeto.ano}</Tag>
        </div>
      </div>

      <h3 className="project__titulo">{projeto.titulo}</h3>

      <p className="project__resumo">{projeto.resumo}</p>

      {/* Transição suave de altura via CSS grid (ver .project__detalhes) */}
      <div className="project__detalhes">
        <div className="project__detalhes-inner">
          <p className="project__descricao">{projeto.descricao}</p>

          <div className="project__tecnologias">
            {projeto.tecnologias.map((tecnologia) => (
              <Tag key={tecnologia} destaque>
                {tecnologia}
              </Tag>
            ))}
          </div>

          {projeto.link && (
            <a
              className="project__link"
              href={projeto.link}
              target="_blank"
              rel="noreferrer"
            >
              Ver projeto <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>

      <button
        type="button"
        className="project__botao"
        aria-expanded={expandido}
        onClick={() => setExpandido((v) => !v)}
      >
        {expandido ? 'Ocultar detalhes' : 'Ver detalhes'}
        <span className={`project__seta ${expandido ? 'girada' : ''}`} aria-hidden="true">
          ↓
        </span>
      </button>
    </article>
  )
}