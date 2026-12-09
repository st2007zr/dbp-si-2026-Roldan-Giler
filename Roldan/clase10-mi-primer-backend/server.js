const express = require ('express');
const app = express();
const PORT = 3000;

app.get('/mensaje', (req, res) => {
    res.json({
        mensaje: 'Hola desde el servidor'
    });
});
app.get('/estudiante', (req, res) => {
    res.json({
        mensaje: 'Hola desde mi segundo endpoint',
        nombres: 'STEVEN LEONARDO ZAMBRANO ROLDAN',
        asignatura: 'Desarrollo Basado en Plataforma'
    });
});

app.get('/info', (req, res) => {
    res.json({
        proyecto: 'Mi primer backend',
        asignatura: 'Desarrollo Basado en Plataforma',
        estado: 'Activo'
    });
});

app.listen(PORT, ()=>{
    console.log(`Servidor ejecutándose en
http://localhost:${PORT}`);
});