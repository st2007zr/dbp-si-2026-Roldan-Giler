const express = require('express');
const app = express();
const PORT = 3000;

// Permite recibir datos en formato JSON
app.use(express.json());
// Publica los archivos de la carpeta public
app.use(express.static('public'));

// "Base de datos" temporal
let productos = [
  { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Computación' },
  { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Accesorios' },
  { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Accesorios' }
];
let siguienteId = 4;


function precioValido(precio) {
  if (precio === null || precio === '' || typeof precio === 'boolean') return false;
  const n = Number(precio);
  return Number.isFinite(n) && n >= 0;
}




app.get('/productos', (req, res) => {
  res.json(productos);
});


app.get('/buscar', (req, res) => {
  const texto = (req.query.nombre || '').toString().toLowerCase().trim();
  if (!texto) {
    return res.status(400).json({ error: 'Debe indicar el parámetro nombre' });
  }
  const resultado = productos.filter(p =>
    p.nombre.toLowerCase().includes(texto)
  );
  res.json(resultado);
});

// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    return res.status(404)
      .json({ error: 'Producto no encontrado' });
  }
  res.json(producto);
});



app.post('/productos', (req, res) => {
  const { nombre, precio, categoria } = req.body;

  if (!nombre || precio === undefined) {
    return res.status(400).json({
      error: 'Nombre y precio son obligatorios'
    });
  }
 
  if (!precioValido(precio)) {
    return res.status(400).json({
      error: 'El precio debe ser un número mayor o igual a 0'
    });
  }

  const nuevo = {
    id: siguienteId++,
    nombre,
    precio: Number(precio),
    categoria: categoria || 'Sin categoría' // Actividad 1
  };
  productos.push(nuevo);
  res.status(201).json(nuevo);
});


// Actualizar un producto
app.put('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    return res.status(404)
      .json({ error: 'Producto no encontrado' });
  }

  const { nombre, precio, categoria } = req.body;


  if (precio !== undefined && !precioValido(precio)) {
    return res.status(400).json({
      error: 'El precio debe ser un número mayor o igual a 0'
    });
  }

  if (nombre !== undefined) producto.nombre = nombre;
  if (precio !== undefined) producto.precio = Number(precio);
  if (categoria !== undefined) producto.categoria = categoria; // Actividad 1
  res.json(producto);
});


app.delete('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const existe = productos.some(p => p.id === id);
  if (!existe) {
    return res.status(404)
      .json({ error: 'Producto no encontrado' });
  }
  productos = productos.filter(p => p.id !== id);
  res.json({ mensaje: 'Producto eliminado' });
});
app.get('/buscar', (req, res) => {
  const texto = (req.query.nombre || '').toLowerCase().trim();
  const resultados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(texto)
  );
  res.json(resultados);
});
if (typeof precio !== 'number' || Number.isNaN(precio) || precio <= 0) {
  return res.status(400).json({ error: 'El precio debe ser un número mayor que 0' });
}
fetch('/productos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nombre: 'Teclado', precio: -5, categoria: 'Accesorios' })
})
  .then(async (r) => ({ status: r.status, body: await r.json() }))
  .then(console.log);
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
