/* eslint-disable no-undef */
/**
 * geoJSON simple https://tomickigrzegorz.github.io/leaflet-examples/#15.geoJson-simple
 */

// Insertar Mapa inical
let config = {
  minZoom: 3,
  maxZoom: 18,
  
};
// Zoom inicial
const zoom = 8;
// Coordenadas de Zacatecas
const lat = 23;
const lng = -103;

const map = L.map("map", config).setView([lat, lng], zoom);

// Atribuciones
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);


// Agregar GeoJson con fetch
fetch("capas/capa1.geojson")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    L.geoJSON(data, {
      
    }).addTo(map);
  });