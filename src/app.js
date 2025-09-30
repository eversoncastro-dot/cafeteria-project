const express = require("express");
const app = express();
const usuarioRoutes = require("./routes/usuario.routes");

// Middlewares
app.use(express.json()); // para que Express entienda JSON

// Rutas
app.use("/api/usuarios", usuarioRoutes);

// Ruta de prueba (opcional)
app.get("/", (req, res) => {
  res.send("Bienvenido a UniCafé Backend ☕🚀");
});

module.exports = app;
