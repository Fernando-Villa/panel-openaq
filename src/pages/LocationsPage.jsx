import { useEffect, useState } from 'react'
import { fetchLocations } from '../services/openaqApi'
import LocationsTable from '../components/LocationsTable'
import LocationsMap from '../components/LocationsMap'
import StatusMessage from '../components/StatusMessage'

const LIMIT = 20

function LocationsPage() {
  const [locations, setLocations] = useState([])
  const [meta, setMeta] = useState(null)
  const [page, setPage] = useState(1)
  const [country, setCountry] = useState('EC') // Ecuador por defecto
  const [view, setView] = useState('table') // 'table' | 'map'
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadLocations() {
      try {
        setLoading(true)
        setError(null)
        const { results, meta } = await fetchLocations({
          page,
          limit: LIMIT,
          country: country || undefined,
        })
        if (active) {
          setLocations(results)
          setMeta(meta)
        }
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadLocations()
    return () => {
      active = false
    }
  }, [page, country])

  const totalPages = meta?.found ? Math.ceil(meta.found / LIMIT) : null

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1>Ubicaciones de monitoreo</h1>
          <p className="page__subtitle">
            Estaciones que reportan datos de calidad del aire a OpenAQ.
          </p>
        </div>

        <div className="filter-bar">
          <label htmlFor="country">País (ISO 2)</label>
          <input
            id="country"
            type="text"
            placeholder="Ej: EC, US, PE"
            maxLength={2}
            value={country}
            onChange={(e) => {
              setPage(1)
              setCountry(e.target.value.toUpperCase())
            }}
          />

          <div className="view-toggle" role="group" aria-label="Cambiar vista">
            <button
              className={'view-toggle__btn' + (view === 'table' ? ' view-toggle__btn--active' : '')}
              onClick={() => setView('table')}
            >
              📋 Tabla
            </button>
            <button
              className={'view-toggle__btn' + (view === 'map' ? ' view-toggle__btn--active' : '')}
              onClick={() => setView('map')}
            >
              🗺️ Mapa
            </button>
          </div>
        </div>
      </div>

      {loading && <StatusMessage type="loading" message="Cargando ubicaciones..." />}
      {error && <StatusMessage type="error" message={error} />}

      {!loading && !error && (
        <>
          {view === 'table' ? (
            <LocationsTable locations={locations} />
          ) : (
            <LocationsMap locations={locations} />
          )}

          <div className="pagination">
            <button
              className="btn btn--small"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              ← Anterior
            </button>
            <span>
              Página {page}
              {totalPages ? ` de ${totalPages}` : ''}
            </span>
            <button
              className="btn btn--small"
              disabled={locations.length < LIMIT}
              onClick={() => setPage((p) => p + 1)}
            >
              Siguiente →
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default LocationsPage
