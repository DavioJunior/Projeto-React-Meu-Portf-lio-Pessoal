import { Link } from 'react-router-dom'
import { perfil, habilidades, projetos } from '../data/portfolio.js'
import ProfileCard from '../components/ProfileCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Home() {
  // Projetos marcados como destaque aparecem na página inicial.
  const destaques = projetos.filter((p) => p.destaque)

  return (
    <main className="page">
      {/* Apresentação pessoal */}
      <ProfileCard />

      {/* Habilidades (preview) */}
      <SectionHeading
        numero="01"
        rotulo="Habilidades"
        titulo="O que eu estudo e uso"
        descricao="Um pouco de cada tecnologia que tenho explorado. Mais detalhes em Projetos."
      />

      <ul className="skills-grid">
        {habilidades.map((grupo) => (
          <li key={grupo.categoria}>
            <header className="skills-grid__grupo-cabecalho">
              <span className="skills-grid__icone" aria-hidden="true">
                {grupo.icone}
              </span>
              <span className="skills-grid__categoria">{grupo.categoria}</span>
            </header>
            <ul className="skills-grid__lista">
              {grupo.itens.map((item) => (
                <li key={item.nome}>{item.nome}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {/* Projetos em destaque */}
      <section className="projetos-destaque">
        <SectionHeading
          numero="02"
          rotulo="Projetos"
          titulo="Alguns trabalhos"
          descricao="Clique em 'Ver detalhes' no projeto para abrir a ficha completa."
        />

        <div className="projetos-grid">
          {destaques.map((projeto, indice) => (
            <div key={projeto.id} className="projeto-destaque-wrap">
              <ProjectCard projeto={projeto} indice={indice} />
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <p>Quer conhecer todos os projetos?</p>
        <Link to="/projetos" className="btn btn--acentuado">
          Ver todos os projetos
        </Link>
      </section>
    </main>
  )
}