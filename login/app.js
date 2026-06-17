const express = require('express'); // Importamos la librería
const app = express();              // Creamos la aplicación
const path = require('path');       // Herramienta para manejar rutas de carpetas


//Por defecto node.js no sabe leer datos que vienen de un formulario. Esto permite que el servidor entienda el formato JSON. que es como JS envia datos.
app.use(express.json());
app.use(express.urlencoded({extended: true}));
// 1. Servir archivos estáticos
// Esto es vital: le dice a Node que busque el CSS e imágenes en tu carpeta actual
app.use(express.static(__dirname));

// 2. Ruta principal
// Cuando alguien visite la dirección principal, entregamos el HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 3. Encender el motor
const PUERTO = 3000;
app.listen(PUERTO, () => {
    console.log(`--- Servidor corriendo con éxito ---`);
    console.log(`Accede en: http://localhost:${PUERTO}`);
});

//Ruta de Recepción, creamos una ruta POST que a diferencia de GET que sirve para pedir cosas, POST servira para enviar cosas.
app.post('/login', (req, res) =>{
    const { email, password } = req.body;
    console.log(`Intento de login con:  ${email}`);

    res.json({mensaje: "Datos recibidos en el servidor"});
})