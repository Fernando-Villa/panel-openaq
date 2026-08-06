import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import HomePage from './pages/HomePage'
import LocationsPage from './pages/LocationsPage'
import LocationSensorsPage from './pages/LocationSensorsPage'
import SensorMeasurementsPage from './pages/SensorMeasurementsPage'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <div className="app-body">
        <Sidebar />
        <main className="app-content">
          <Routes>
            {/* Página de inicio */}
            <Route path="/" element={<HomePage />} />

            {/* Listado de ubicaciones / estaciones */}
            <Route path="/locations" element={<LocationsPage />} />

            {/* Sensores de una ubicación específica (ruta dinámica) */}
            <Route
              path="/locations/:locationId/sensors"
              element={<LocationSensorsPage />}
            />

            {/* Mediciones de un sensor específico (ruta dinámica anidada) */}
            <Route
              path="/locations/:locationId/sensors/:sensorId/measurements"
              element={<SensorMeasurementsPage />}
            />

            {/* Ruta 404 */}
            <Route
              path="*"
              element={
                <div className="page">
                  <h1>404</h1>
                  <p>La página que buscas no existe.</p>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
