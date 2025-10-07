const express = require("express");
const router = express.Router();
const productoController = require("../controllers/producto.controller");
const { verificarToken, soloAdmin } = require("../middleware/auth");

// Listar productos (acceso público)
router.get("/", productoController.listar);

// Crear producto (solo admin)
router.post("/", verificarToken, soloAdmin, productoController.crear);

// Actualizar producto (solo admin)
router.put("/:id", verificarToken, soloAdmin, productoController.actualizar);

// Eliminar producto (solo admin)
router.delete("/:id", verificarToken, soloAdmin, productoController.eliminar);

module.exports = router;
