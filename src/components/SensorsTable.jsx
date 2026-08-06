import { Link, useParams } from 'react-router-dom'

// Props: sensors (array), recibido desde LocationSensorsPage
function SensorsTable({ sensors }) {
  const { locationId } = useParams()

  if (sensors.length === 0) {
    return <p className="empty-state">Esta ubicación no tiene sensores registrados.</p>
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Sensor</th>
            <th>Parámetro</th>
            <th>Unidad</th>
            <th>Último dato</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sensors.map((sensor) => (
            <tr key={sensor.id}>
              <td data-label="Sensor">{sensor.name}</td>
              <td data-label="Parámetro">
                {sensor.parameter?.displayName ?? sensor.parameter?.name}
              </td>
              <td data-label="Unidad">{sensor.parameter?.units ?? '—'}</td>
              <td data-label="Último dato">
                {sensor.datetimeLast?.local
                  ? new Date(sensor.datetimeLast.local).toLocaleString()
                  : 'Sin datos recientes'}
              </td>
              <td data-label="">
                <Link
                  className="btn btn--small"
                  to={`/locations/${locationId}/sensors/${sensor.id}/measurements`}
                >
                  Ver mediciones
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default SensorsTable
