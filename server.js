const express = require("express");
const path = require("path");

const app = express();
const PORT = 8080;

// 👉 Servir archivos estáticos del cliente (CSR)
app.use(express.static(path.join(__dirname, "csr")));

// 👉 Si no encuentra ruta, devuelve index.html (SPA)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "csr", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://127.0.0.1:${PORT}`);
});
