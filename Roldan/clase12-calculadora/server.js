const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const CARPETA_BASE = __dirname;

const TIPOS_MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    // Limpia parámetros de consulta si los hubiera y resuelve la ruta
    const urlLimpia = req.url.split('?')[0];
    let rutaRelativa = urlLimpia === '/' ? 'index.html' : urlLimpia.replace(/^\/+/, '');
    const rutaCompleta = path.resolve(CARPETA_BASE, rutaRelativa);

    // Evita salir de la carpeta del proyecto (path traversal)
    if (!rutaCompleta.startsWith(CARPETA_BASE)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Acceso denegado');
        return;
    }

    fs.readFile(rutaCompleta, (err, contenido) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Archivo no encontrado');
            return;
        }

        const ext = path.extname(rutaCompleta).toLowerCase();
        const contentType = TIPOS_MIME[ext] || 'application/octet-stream';

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(contenido);
    });
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
