import { sobre, habilidades } from '../data/portfolio.js'
import SectionHeading from '../components/SectionHeading.jsx'
import SkillCard from '../components/SkillCard.jsx'

export default function About() {
  return (
    <main className="page">
      <SectionHeading
        numero="04"
        rotulo="Sobre mim"
        titulo="Quem sou e para onde vou"
        descricao="Interesses, objetivos acadêmicos e profissionais."
      />

      <div className="sobre-grid">
        <div className="sobre-textos">
          {sobre.paragrafos.map((paragrafo, indice) => (
            <p key={indice}>{paragrafo}</p>
          ))}

          <h3 className="sobre__subtitulo">Interesses</h3>
          <ul className="sobre__interesses">
            {sobre.interesses.map((interesse) => (
              <li key={interesse}>{interesse}</li>
            ))}
          </ul>
        </div>

        <div className="sobre-linha-tempo">
          <h3 className="sobre__subtitulo">Caminho até aqui</h3>
          <ul className="linha-tempo">
            {sobre.linhaDoTempo.map((marco) => (
              <li key={marco.ano} className="linha-tempo__item">
                <span className="linha-tempo__ano">{marco.ano}</span>
                <h4 className="linha-tempo__titulo">{marco.titulo}</h4>
                <p className="linha-tempo__descricao">{marco.descricao}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Habilidades detalhadas — SkillCard é um componente reutilizável
          que recebe o grupo de tecnologias por props. */}
      <section className="sobre-habilidades">
        <SectionHeading
          numero="05"
          rotulo="Habilidades"
          titulo="Meu nível de conhecimento"
          descricao="Barras de progresso ilustram o quanto cada tecnologia está no meu radar de estudos."
        />

        <div className="skills-detalhado">
          {habilidades.map((grupo) => (
            <SkillCard key={grupo.categoria} grupo={grupo} />
          ))}
        </div>
      </section>
    </main>
  )
}
