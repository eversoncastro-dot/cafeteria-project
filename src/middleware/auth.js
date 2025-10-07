const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "unicafe_secret";

// Middleware general: verifica si el token es válido
function verificarToken(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(403).json({ mensaje: "Token no proporcionado" });

  try {
    const decoded = jwt.verify(token.replace("Bearer ", ""), SECRET_KEY);
    req.usuario = decoded;
    next();
  } catch (error) {
    res.status(401).json({ mensaje: "Token inválido o expirado" });
  }
}

// Middleware solo para administradores
function soloAdmin(req, res, next) {
  if (req.usuario.rol !== "admin") {
    return res.status(403).json({ mensaje: "Acceso denegado: solo administradores" });
  }
  next();
}

module.exports = { verificarToken, soloAdmin };
