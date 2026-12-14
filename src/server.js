// Importamos la librería Express
const express = require('express');
// Importamos nuestras funciones de la calculadora
const { sumar, restar, multiplicar, dividir } = require('./calculadora');

const morgan = require('morgan');

// Creamos la aplicación de Express
const app = express();
// Definimos el puerto. Render nos lo dará en una variable de entorno,
// si no, usamos el 3000 para local.
const PORT = process.env.PORT || 3000;

// --- MIDDLEWARES ---
// Usamos 'morgan' con el formato 'combined' (estándar Apache).
// Esto registrará automáticamente: IP, fecha, método, URL, estado, user-agent.
app.use(morgan('combined'));

// --- RUTAS DE MONITORIZACIÓN (Criterio e) ---
ssapp.get('/health', (req, res) => {
  res.json({
    status: 'UP',
    timestamp: new Date(),
    uptime: process.uptime() // Segundos que lleva encendido el servidor
  });
});

// Definimos una ruta "Home" (/)
app.get('/', (req, res) => {
  res.send('Los huevos de pascua de San andrea en particular tiene la facultad de ser oscuros... y muy.... tetricos. plin');
});

// Definimos una ruta para sumar
app.get('/sumar', (req, res) => {
  // Obtenemos 'a' y 'b' de la URL (query parameters)
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);
  
  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }

  const resultado = sumar(a, b);
  res.send(`El resultado de sumar ${a} + ${b} es ${resultado}`);
});

// Definimos una ruta para restar
app.get('/restar', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }
  
  const resultado = restar(a, b);
  res.send(`El resultado de restar ${a} - ${b} es ${resultado}`);
});

// Definimos una ruta para multiplicar
app.get('/multiplicar', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }
  
  const resultado = multiplicar(a, b);
  res.send(`El resultado de multipliar ${a} * ${b} es ${resultado}`);
});

// Definimos una ruta para dividir
app.get('/dividir', (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Error: "a" y "b" deben ser números.');
  }
  
  const resultado = dividir(a, b);
  res.send(`El resultado de dividir ${a} / ${b} es ${resultado}`);
});

// Definimos una ruta "mensaje" (/)
app.get('/mensaje', (req, res) => {
  res.send('Este es un mensaje de prueba 2.');
});

// Ponemos el servidor a "escuchar" en el puerto definido
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});