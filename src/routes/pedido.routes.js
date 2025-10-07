const express = require("express");
const router = express.Router();
const pedidoController = require("../controllers/pedido.controller");
const { verificarToken } = require("../middleware/auth");

// Crear un nuevo pedido (solo usuarios autenticados)
router.post("/", verificarToken, pedidoController.crear);

// Listar pedidos (clientes ven los suyos / admin ve todos)
router.get("/", verificarToken, pedidoController.listar);

module.exports = router;
