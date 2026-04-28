const express = require('express');
const app = express();
const PORT = 3000;

//nuestro servidor entetienda sintaxis json
app.use(express.json());

//para que nuestra aplicacion funcione 

app.listen(PORT, () => {
    console.log(`Servidor API funcionanado en http://localhost:${PORT}`);
});

//direccione a la pagina de incio / direcciones por defecto al index.html
const path = require('path');
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/pages', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages/pages.html'));
});

//generar nuestra coleccion de productos(datos) (parecido a una base de datos)
let productos = [
    { id: 1, nombre: 'Plumon', precio: 3 },
    { id: 2, nombre: 'Mota', precio: 5 },
    { id: 3, nombre: 'Borrador', precio: 2 },
    { id: 4, nombre: 'Cuaderno', precio: 10 },
    { id: 5, nombre: 'Lapiz', precio: 1 },
    { id: 6, nombre: 'Regla', precio: 4 },

];

//Read para obtener la lista de productos
app.get('/productos', (req, res) => {
    res.json(productos);
}); 
