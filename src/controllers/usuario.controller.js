const { Usuario } = require("../../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// clave secreta para firmar tokens 
const SECRET_KEY = process.env.JWT_SECRET || "unicafe_secret";

module.exports = {
  // Registrar un nuevo usuario
  async registrar(req, res) {
    try {
      const { nombre, email, password, rol } = req.body;

      // encriptar contraseña
      const hashedPassword = await bcrypt.hash(password, 10);

      const usuario = await Usuario.create({
        nombre,
        email,
        password: hashedPassword,
        rol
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

      // generar token JWT
      const token = jwt.sign(
        { id: usuario.id, rol: usuario.rol },
        SECRET_KEY,
        { expiresIn: "2h" }
      );

      res.json({ mensaje: "Login exitoso", token });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
