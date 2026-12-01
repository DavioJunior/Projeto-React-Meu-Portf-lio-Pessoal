export default function ThemeToggle({ tema, aoAlternar }) {
  const escuro = tema === 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={aoAlternar}
      aria-label={escuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
    >
      <span className="theme-toggle__icone" aria-hidden="true">
        {escuro ? '☀' : '☾'}
      </span>
      <span className="theme-toggle__texto">{escuro ? 'Claro' : 'Escuro'}</span>
    </button>
  )
}
