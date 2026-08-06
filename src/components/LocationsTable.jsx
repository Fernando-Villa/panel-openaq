import { Link } from 'react-router-dom'

// Props: locations (array), recibido desde LocationsPage
function LocationsTable({ locations }) {
  if (locations.length === 0) {
    return <p className="empty-state">No se encontraron ubicaciones.</p>
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>País</th>
            <th>Localidad</th>
            <th># Sensores</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {locations.map((location) => (
            <tr key={location.id}>
              <td data-label="Nombre">{location.name || 'Sin nombre'}</td>
              <td data-label="País">{location.country?.name ?? '—'}</td>
              <td data-label="Localidad">{location.locality ?? '—'}</td>
              <td data-label="# Sensores">{location.sensors?.length ?? 0}</td>
              <td data-label="Estado">
                <span
                  className={
                    'badge ' +
                    (location.isMonitor ? 'badge--active' : 'badge--inactive')
                  }
                >
                  {location.isMonitor ? 'Monitor' : 'Referencia'}
                </span>
              </td>
              <td data-label="">
                <Link
                  className="btn btn--small"
                  to={`/locations/${location.id}/sensors`}
                >
                  Ver sensores
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default LocationsTable
