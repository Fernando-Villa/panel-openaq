import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchLocationById, fetchSensorsByLocation } from '../services/openaqApi'
import SensorsTable from '../components/SensorsTable'
import LocationsMap from '../components/LocationsMap'
import StatusMessage from '../components/StatusMessage'

function LocationSensorsPage() {
  // Parámetro dinámico definido en App.jsx: /locations/:locationId/sensors
  const { locationId } = useParams()

  const [location, setLocation] = useState(null)
  const [sensors, setSensors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadData() {
      try {
        setLoading(true)
        setError(null)
        const [locationData, sensorsData] = await Promise.all([
          fetchLocationById(locationId),
          fetchSensorsByLocation(locationId),
        ])
        if (active) {
          setLocation(locationData)
          setSensors(sensorsData)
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
  }, [locationId])

  return (
    <div className="page">
      <Link to="/locations" className="breadcrumb">
        ← Volver a ubicaciones
      </Link>

      <div className="page__header">
        <div>
          <h1>{location ? location.name : 'Sensores de la ubicación'}</h1>
          {location && (
            <p className="page__subtitle">
              {location.locality ? `${location.locality}, ` : ''}
              {location.country?.name} · {sensors.length} sensor(es)
            </p>
          )}
        </div>
      </div>

      {loading && <StatusMessage type="loading" message="Cargando sensores..." />}
      {error && <StatusMessage type="error" message={error} />}
      {!loading && !error && location && (
        <>
          <LocationsMap
            locations={[{ ...location, sensors }]}
            center={
              location.coordinates
                ? [location.coordinates.latitude, location.coordinates.longitude]
                : undefined
            }
            zoom={12}
          />
          <SensorsTable sensors={sensors} />
        </>
      )}
    </div>
  )
}

export default LocationSensorsPage
