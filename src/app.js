const express = require("express");
const app = express();

// Importar rutas
const usuarioRoutes = require("./routes/usuario.routes");
const productoRoutes = require("./routes/producto.routes");
const pedidoRoutes = require("./routes/pedido.routes");

// Middleware para que Express entienda JSON
app.use(express.json());

// Rutas principales
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/productos", productoRoutes);
app.use("/api/pedidos", pedidoRoutes);

// Ruta raíz (página principal)
app.get("/", (req, res) => {
  res.send("Bienvenido a UniCafé Backend ☕🚀");
});

// Exportar aplicación
module.exports = app;
