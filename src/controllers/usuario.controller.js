const { Usuario } = require("../../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.JWT_SECRET || "unicafe_secret";

module.exports = {
  // Registrar un nuevo usuario
  async registrar(req, res) {
    try {
      const { nombre, email, password, rol } = req.body;

      const hashedPassword = await bcrypt.hash(password, 10);

      const usuario = await Usuario.create({
        nombre,
        email,
        password: hashedPassword,
        rol: rol || "cliente"
      });

      res.status(201).json({ mensaje: "Usuario registrado", usuario });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Iniciar sesión
  async login(req, res) {
    try {
      const { email, password } = req.body;

      const usuario = await Usuario.findOne({ where: { email } });
      if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

      const valido = await bcrypt.compare(password, usuario.password);
      if (!valido) return res.status(401).json({ error: "Credenciales inválidas" });

      const token = jwt.sign(
        { id: usuario.id, rol: usuario.rol },
        SECRET_KEY,
        { expiresIn: "1d" }
      );

      res.json({ mensaje: "Login exitoso", token });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Listar usuarios
  async listar(req, res) {
    try {
      const usuarios = await Usuario.findAll();
      res.json(usuarios);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Eliminar usuario por ID
  async eliminar(req, res) {
    try {
      const { id } = req.params;
      const usuario = await Usuario.findByPk(id);

      if (!usuario) {
        return res.status(404).json({ error: "Usuario no encontrado" });
      }

      await usuario.destroy();
      res.json({ mensaje: "Usuario eliminado correctamente" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
