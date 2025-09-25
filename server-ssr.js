// Importamos Express
const express = require("express");
const path = require("path");

// Creamos la app SSR
const app = express();
const PORT = 4000;

// Configuramos el motor de plantillas EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Ruta principal: el servidor renderiza la vista con datos
app.get("/", (req, res) => {
  res.render("index", { mensaje: "Hola desde SSR ⚡ (renderizado en el servidor)" });
});

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`SSR corriendo en http://127.0.0.1:${PORT}`);
});
