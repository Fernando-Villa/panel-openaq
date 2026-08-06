// src/services/openaqApi.js
//
// Capa de servicios: aquí se concentra toda la comunicación con la API
// REST de OpenAQ (v3). Ningún componente hace fetch directamente; todos
// llaman a las funciones exportadas de este archivo.
//
// En desarrollo, las peticiones viajan a través del proxy configurado en
// vite.config.js (ruta "/api/openaq"), el cual reenvía la petición a
// https://api.openaq.org/v3 agregando la cabecera X-API-Key. Así evitamos
// exponer la API Key en el código del navegador.

const BASE_URL = '/api/openaq'

/**
 * Función interna que realiza el fetch, valida la respuesta y
 * devuelve el arreglo "results" que entrega la API de OpenAQ.
 */
async function getJson(path, params = {}) {
  const url = new URL(BASE_URL + path, window.location.origin)

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  })

  const response = await fetch(url.pathname + url.search)

  if (!response.ok) {
    throw new Error(
      `Error ${response.status} al consultar la API de OpenAQ (${path})`
    )
  }

  const data = await response.json()
  return data
}

/**
 * Obtiene el listado de ubicaciones / estaciones de monitoreo.
 * @param {{page?: number, limit?: number, country?: string}} options
 */
export async function fetchLocations({ page = 1, limit = 20, country } = {}) {
  const data = await getJson('/locations', {
    page,
    limit,
    iso: country, // código ISO de país, ej. "EC"
    order_by: 'id',
  })
  return {
    results: data.results ?? [],
    meta: data.meta ?? {},
  }
}

/**
 * Obtiene el detalle de una ubicación específica.
 * @param {number|string} locationId
 */
export async function fetchLocationById(locationId) {
  const data = await getJson(`/locations/${locationId}`)
  return data.results?.[0] ?? null
}

/**
 * Obtiene los sensores que pertenecen a una ubicación.
 * @param {number|string} locationId
 */
export async function fetchSensorsByLocation(locationId) {
  const data = await getJson(`/locations/${locationId}/sensors`)
  return data.results ?? []
}

/**
 * Obtiene el detalle de un sensor específico.
 * @param {number|string} sensorId
 */
export async function fetchSensorById(sensorId) {
  const data = await getJson(`/sensors/${sensorId}`)
  return data.results?.[0] ?? null
}

/**
 * Obtiene las mediciones registradas por un sensor.
 * @param {number|string} sensorId
 * @param {{page?: number, limit?: number}} options
 */
export async function fetchMeasurementsBySensor(
  sensorId,
  { page = 1, limit = 50 } = {}
) {
  const data = await getJson(`/sensors/${sensorId}/measurements`, {
    page,
    limit,
  })
  return {
    results: data.results ?? [],
    meta: data.meta ?? {},
  }
}
