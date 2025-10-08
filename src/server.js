const app = require("./app");

const PORT = process.env.PORT || 3000;

const { sequelize } = require("../models");

// 🔄 Sincronizar base de datos temporalmente
sequelize.sync({ alter: true }).then(() => {
  console.log("✅ Base de datos actualizada correctamente con nuevos campos");
});


app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
