# Panel OpenAQ 🌎

Panel de monitoreo ambiental construido con **React + Vite** que consume la
API REST v3 de [OpenAQ](https://docs.openaq.org) para navegar jerárquicamente:

```
Ubicaciones  →  Sensores de una ubicación  →  Mediciones de un sensor
```

## Demo / capturas

_Agregar aquí el enlace al deploy (Vercel/Netlify) si aplica._

## Tecnologías

- React 19 + Vite
- React Router DOM (rutas dinámicas)
- Componentes funcionales + props
- Capa de servicios (`src/services/openaqApi.js`)
- Proxy de Vite para ocultar la API Key de OpenAQ
- CSS responsivo (móvil / tablet / escritorio) sin frameworks externos
- Mapa interactivo con Leaflet + OpenStreetMap (sin API key adicional), mostrando las estaciones y sus sensores
- Filtro de país con **Ecuador (EC)** como valor por defecto

## Estructura del proyecto

```
src/
├── components/
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   ├── SummaryCards.jsx
│   ├── LocationsTable.jsx
│   ├── LocationsMap.jsx
│   ├── SensorsTable.jsx
│   ├── MeasurementsTable.jsx
│   └── StatusMessage.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── LocationsPage.jsx
│   ├── LocationSensorsPage.jsx
│   └── SensorMeasurementsPage.jsx
├── services/
│   └── openaqApi.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Rutas

| Ruta | Página | Descripción |
|---|---|---|
| `/` | HomePage | Bienvenida y resumen general |
| `/locations` | LocationsPage | Listado de ubicaciones/estaciones |
| `/locations/:locationId/sensors` | LocationSensorsPage | Sensores de una ubicación (ruta dinámica) |
| `/locations/:locationId/sensors/:sensorId/measurements` | SensorMeasurementsPage | Mediciones de un sensor (ruta dinámica anidada) |

## Cómo ejecutar el proyecto

1. Clonar el repositorio e instalar dependencias:

   ```bash
   npm install
   ```

2. Obtener una API Key gratuita en <https://explore.openaq.org/register> e
   iniciar sesión, ir a tu perfil y copiar la key.

3. Crear un archivo `.env` en la raíz (basado en `.env.example`):

   ```
   OPENAQ_API_KEY=tu_api_key_aqui
   ```

4. Levantar el entorno de desarrollo:

   ```bash
   npm run dev
   ```

   La app corre en `http://localhost:5173`. Las peticiones a
   `/api/openaq/*` son redirigidas por el proxy de Vite (ver
   `vite.config.js`) hacia `https://api.openaq.org/v3`, agregando la
   cabecera `X-API-Key` sin exponerla en el navegador.

## Notas sobre la API

- OpenAQ v3 requiere API Key en todas las peticiones (`X-API-Key`).
- Endpoints usados:
  - `GET /v3/locations` — listado de ubicaciones
  - `GET /v3/locations/{id}` — detalle de una ubicación
  - `GET /v3/locations/{id}/sensors` — sensores de una ubicación
  - `GET /v3/sensors/{id}` — detalle de un sensor
  - `GET /v3/sensors/{id}/measurements` — mediciones de un sensor

## Autor

_Agregar nombre, curso y datos del estudiante._
