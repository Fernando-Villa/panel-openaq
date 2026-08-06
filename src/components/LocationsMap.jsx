import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Link } from 'react-router-dom'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import 'leaflet/dist/leaflet.css'

// Leaflet + Vite necesitan que el ícono por defecto se registre manualmente,
// de lo contrario el marcador se ve roto (bug conocido de leaflet con bundlers).
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

// Props:
// - locations: array de ubicaciones con coordinates {latitude, longitude}
// - center: [lat, lng] opcional para centrar el mapa
// - zoom: nivel de zoom inicial
function LocationsMap({ locations, center, zoom = 7 }) {
  const withCoords = locations.filter(
    (loc) => loc.coordinates?.latitude && loc.coordinates?.longitude
  )

  const mapCenter =
    center ??
    (withCoords.length
      ? [withCoords[0].coordinates.latitude, withCoords[0].coordinates.longitude]
      : [-1.8312, -78.1834]) // centro aproximado de Ecuador como respaldo

  if (withCoords.length === 0) {
    return (
      <p className="empty-state">
        Ninguna de las ubicaciones mostradas tiene coordenadas disponibles para el mapa.
      </p>
    )
  }

  return (
    <div className="map-wrapper">
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {withCoords.map((location) => (
          <Marker
            key={location.id}
            position={[location.coordinates.latitude, location.coordinates.longitude]}
            icon={defaultIcon}
          >
            <Popup>
              <strong>{location.name}</strong>
              <br />
              {location.locality ? `${location.locality}, ` : ''}
              {location.country?.name}
              <br />
              {location.sensors?.length ?? 0} sensor(es):
              <ul style={{ margin: '4px 0', paddingLeft: '18px' }}>
                {(location.sensors ?? []).slice(0, 6).map((sensor) => (
                  <li key={sensor.id}>
                    {sensor.parameter?.displayName ?? sensor.name}
                  </li>
                ))}
              </ul>
              <Link to={`/locations/${location.id}/sensors`}>Ver sensores →</Link>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default LocationsMap
