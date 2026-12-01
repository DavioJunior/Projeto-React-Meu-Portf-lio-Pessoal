import { useState } from 'react'
import { projetos } from '../data/portfolio.js'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Tag from '../components/Tag.jsx'

export default function Projects() {
  const todasAsCategorias = [
    'Todos',
    ...new Set(projetos.map((projeto) => projeto.categoria)),
  ]

  // useState guarda o filtro selecionado. Começa em "Todos".
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos')

  const projetosFiltrados =
    categoriaSelecionada === 'Todos'
      ? projetos
      : projetos.filter(
          (projeto) => projeto.categoria === categoriaSelecionada
        )

  return (
    <main className="page">
      <SectionHeading
        numero="03"
        rotulo="Projetos"
        titulo="Projetos e experiências"
        descricao="Filtre por categoria usando as abas acima. Cada projeto tem uma ficha com mais detalhes."
      />

      {/* Filtro com abas — exemplo de useState controlando a exibição */}
      <nav className="filtros" aria-label="Filtrar projetos">
        {todasAsCategorias.map((categoria) => {
          const ativo = categoria === categoriaSelecionada
          return (
            <button
              key={categoria}
              type="button"
              className={`filtro__botao ${ativo ? 'is-ativo' : ''}`}
              aria-pressed={ativo}
              onClick={() => setCategoriaSelecionada(categoria)}
            >
              {categoria}
            </button>
          )
        })}
      </nav>

      <div className="projetos-grid">
        {projetosFiltrados.map((projeto, indice) => (
          <div key={projeto.id} className="projeto-card-wrap">
            <ProjectCard projeto={projeto} indice={indice} />
          </div>
        ))}

        {projetosFiltrados.length === 0 && (
          <p className="vazio">
            Nenhum projeto nesta categoria.
          </p>
        )}
      </div>
    </main>
  )
}