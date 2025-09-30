const express = require("express");
const router = express.Router();
const usuarioController = require("../controllers/usuario.controller");

// Ruta para registrar un nuevo usuario
router.post("/register", usuarioController.registrar);

// Ruta para iniciar sesión
router.post("/login", usuarioController.login);

module.exports = router;
