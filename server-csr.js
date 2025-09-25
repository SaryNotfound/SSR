// Importamos Express
const express = require("express");
const path = require("path");

// Creamos la app CSR
const app = express();
const PORT = 3000;

// Middleware para servir archivos estáticos (HTML, JS, CSS) desde la carpeta "csr"
app.use(express.static(path.join(__dirname, "csr")));

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`CSR corriendo en http://127.0.0.1:${PORT}`);
});
