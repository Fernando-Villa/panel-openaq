// Componente reutilizable para mostrar estados de carga o error.
// Props: type ("loading" | "error"), message (string)
function StatusMessage({ type = 'loading', message }) {
  if (type === 'error') {
    return (
      <div className="status-message status-message--error">
        <span>⚠️</span>
        <p>{message || 'Ocurrió un error al consultar la API de OpenAQ.'}</p>
      </div>
    )
  }

  return (
    <div className="status-message status-message--loading">
      <span className="spinner" aria-hidden="true" />
      <p>{message || 'Cargando datos...'}</p>
    </div>
  )
}

export default StatusMessage
