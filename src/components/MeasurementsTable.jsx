// Props: measurements (array), unit (string), recibido desde SensorMeasurementsPage
function MeasurementsTable({ measurements, unit }) {
  if (measurements.length === 0) {
    return <p className="empty-state">Este sensor aún no tiene mediciones disponibles.</p>
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Fecha (local)</th>
            <th>Valor</th>
            <th>Unidad</th>
            <th>Cobertura</th>
          </tr>
        </thead>
        <tbody>
          {measurements.map((measurement, index) => (
            <tr key={`${measurement.period?.datetimeFrom?.utc}-${index}`}>
              <td data-label="Fecha (local)">
                {measurement.period?.datetimeFrom?.local
                  ? new Date(measurement.period.datetimeFrom.local).toLocaleString()
                  : '—'}
              </td>
              <td data-label="Valor">{measurement.value ?? '—'}</td>
              <td data-label="Unidad">{unit ?? '—'}</td>
              <td data-label="Cobertura">
                {measurement.coverage?.percentComplete
                  ? `${measurement.coverage.percentComplete.toFixed(0)}%`
                  : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default MeasurementsTable
