import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchSensorById, fetchMeasurementsBySensor } from '../services/openaqApi'
import MeasurementsTable from '../components/MeasurementsTable'
import StatusMessage from '../components/StatusMessage'

const LIMIT = 25

function SensorMeasurementsPage() {
  // Parámetros dinámicos: /locations/:locationId/sensors/:sensorId/measurements
  const { locationId, sensorId } = useParams()

  const [sensor, setSensor] = useState(null)
  const [measurements, setMeasurements] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadData() {
      try {
        setLoading(true)
        setError(null)
        const [sensorData, measurementsData] = await Promise.all([
          fetchSensorById(sensorId),
          fetchMeasurementsBySensor(sensorId, { page, limit: LIMIT }),
        ])
        if (active) {
          setSensor(sensorData)
          setMeasurements(measurementsData.results)
        }
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadData()
    return () => {
      active = false
    }
  }, [sensorId, page])

  return (
    <div className="page">
      <Link to={`/locations/${locationId}/sensors`} className="breadcrumb">
        ← Volver a sensores
      </Link>

      <div className="page__header">
        <div>
          <h1>{sensor ? sensor.name : 'Mediciones del sensor'}</h1>
          {sensor && (
            <p className="page__subtitle">
              Parámetro: {sensor.parameter?.displayName} (
              {sensor.parameter?.units})
            </p>
          )}
        </div>
      </div>

      {loading && <StatusMessage type="loading" message="Cargando mediciones..." />}
      {error && <StatusMessage type="error" message={error} />}

      {!loading && !error && (
        <>
          <MeasurementsTable
            measurements={measurements}
            unit={sensor?.parameter?.units}
          />

          <div className="pagination">
            <button
              className="btn btn--small"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              ← Anterior
            </button>
            <span>Página {page}</span>
            <button
              className="btn btn--small"
              disabled={measurements.length < LIMIT}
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

export default SensorMeasurementsPage
