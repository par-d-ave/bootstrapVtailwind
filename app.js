const express = require('express');
const { obtenerCabecera, obtenerTarjetas } = require('./data');

const app = express();
const PUERTO = 3000;

app.set('view engine', 'ejs');

// Mismos datos para las dos vistas
function datosVista() {
  return {
    cabecera: obtenerCabecera(),
    tarjetas: obtenerTarjetas(),
  };
}

app.get('/bootstrap', (req, res) => {
  res.render('bootstrap', datosVista());
});

app.get('/tailwind', (req, res) => {
  res.render('tailwind', datosVista());
});

app.listen(PUERTO, () => {
  console.log(`Servidor en http://localhost:${PUERTO}`);
});