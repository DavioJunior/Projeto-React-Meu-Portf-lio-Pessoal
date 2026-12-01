/* Card de um grupo de habilidades.
   Props:
   - grupo: objeto { categoria, icone, itens: [{ nome, nivel }] } */
export default function SkillCard({ grupo }) {
  return (
    <article className="skill-card">
      <header className="skill-card__cabecalho">
        <span className="skill-card__icone" aria-hidden="true">
          {grupo.icone}
        </span>
        <h3 className="skill-card__titulo">{grupo.categoria}</h3>
      </header>

      <ul className="skill-card__lista">
        {grupo.itens.map((item) => (
          <li key={item.nome} className="skill">
            <div className="skill__topo">
              <span className="skill__nome">{item.nome}</span>
              <span className="skill__nivel">{item.nivel}%</span>
            </div>

            {/* Barra de progresso: a largura vem do próprio dado.
                É um span com style inline porque o valor é dinâmico. */}
            <div
              className="skill__trilho"
              role="progressbar"
              aria-valuenow={item.nivel}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={item.nome}
            >
              <span
                className="skill__barra"
                style={{ width: `${item.nivel}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </article>
  )
}