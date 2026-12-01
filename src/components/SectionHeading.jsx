/* Cabeçalho de seção reutilizável.
   Recebido por props:
   - numero: índice decorativo ("01", "02"...)
   - rotulo: texto pequeno em maiúsculas
   - titulo: título principal da seção
   - descricao: parágrafo opcional */
export default function SectionHeading({ numero, rotulo, titulo, descricao }) {
  return (
    <header className="section-heading">
      <div className="section-heading__rotulo">
        {numero && <span className="section-heading__numero">{numero}</span>}
        <span>{rotulo}</span>
      </div>

      <h2 className="section-heading__titulo">{titulo}</h2>

      {descricao && <p className="section-heading__descricao">{descricao}</p>}
    </header>
  )
}