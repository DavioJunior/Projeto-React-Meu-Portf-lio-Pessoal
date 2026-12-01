import { perfil } from '../data/portfolio.js'

/* Card de apresentação.
   Não recebe props aqui: ele importa direto o objeto "perfil".
   (As props aparecem em componentes que precisam ser reutilizados
   com dados diferentes, como SkillCard e ProjectCard.) */
export default function ProfileCard() {
  const { nome, funcao, foto, descricao, local, disponivel } = perfil

  return (
    <section className="profile">
      <div className="profile__foto-wrap">
        {/* moldura decorativa deslocada, feita só com CSS */}
        <span className="profile__moldura" aria-hidden="true" />
        <img
          className="profile__foto"
          src={foto}
          alt={`Foto de perfil de ${nome}`}
          loading="lazy"
        />
      </div>

      <div className="profile__conteudo">
        <p className="profile__saudacao">
          <span className="profile__saudacao-linha" aria-hidden="true" />
          Olá, eu sou
        </p>

        <h1 className="profile__nome">{nome}</h1>

        <p className="profile__funcao">{funcao}</p>

        <p className="profile__descricao">{descricao}</p>

        <ul className="profile__meta">
          <li className="profile__meta-item">
            <span className="profile__meta-chave">Local</span>
            <span>{local}</span>
          </li>
          <li className="profile__meta-item">
            <span className="profile__meta-chave">Status</span>
            <span className={disponivel ? 'status status--on' : 'status'}>
              <span className="status__bolinha" aria-hidden="true" />
              {disponivel ? 'Disponível para oportunidades' : 'Focado nos estudos'}
            </span>
          </li>
        </ul>
      </div>
    </section>
  )
}