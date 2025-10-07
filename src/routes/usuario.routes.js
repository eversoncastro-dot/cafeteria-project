const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuario.controller");

// Registrar usuario
router.post("/register", usuarioController.registrar);

// Iniciar sesión
router.post("/login", usuarioController.login);

// Listar usuarios
router.get("/", usuarioController.listar);

// Eliminar usuario
router.delete("/:id", usuarioController.eliminar);

module.exports = router;
