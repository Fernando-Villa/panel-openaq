import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchLocations } from '../services/openaqApi'
import SummaryCards from '../components/SummaryCards'
import StatusMessage from '../components/StatusMessage'

function HomePage() {
  const [locations, setLocations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadPreview() {
      try {
        setLoading(true)
        const { results } = await fetchLocations({ page: 1, limit: 10 })
        if (active) setLocations(results)
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadPreview()
    return () => {
      active = false
    }
  }, [])

  const totalSensores = locations.reduce(
    (acc, loc) => acc + (loc.sensors?.length ?? 0),
    0
  )
  const monitores = locations.filter((loc) => loc.isMonitor).length

  const cards = [
    { id: 1, icon: '📍', value: locations.length, label: 'Ubicaciones (muestra)' },
    { id: 2, icon: '📡', value: totalSensores, label: 'Sensores encontrados' },
    { id: 3, icon: '✅', value: monitores, label: 'Estaciones monitor' },
  ]

  return (
    <div className="page">
      <section className="hero">
        <h1>Panel de monitoreo ambiental</h1>
        <p>
          Explora estaciones de monitoreo de calidad del aire alrededor del
          mundo utilizando datos abiertos de <strong>OpenAQ</strong>. Navega
          desde las ubicaciones hasta sus sensores y las mediciones
          registradas por cada uno.
        </p>
        <Link to="/locations" className="btn btn--primary">
          Ver ubicaciones →
        </Link>
      </section>

      {loading && <StatusMessage type="loading" message="Cargando resumen..." />}
      {error && <StatusMessage type="error" message={error} />}
      {!loading && !error && <SummaryCards cards={cards} />}
    </div>
  )
}

export default HomePage
