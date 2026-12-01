/* Tag genérica usada para exibir tecnologias.
   Recebe o texto por props e uma flag opcional de destaque. */
export default function Tag({ children, destaque = false }) {
  return (
    <span className={`tag ${destaque ? 'tag--destaque' : ''}`}>{children}</span>
  )
}