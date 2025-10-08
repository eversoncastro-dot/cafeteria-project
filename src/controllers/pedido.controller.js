const { Pedido, Producto, PedidoProducto } = require("../../models");

module.exports = {
  //  Crear un nuevo pedido
  async crear(req, res) {
    try {
      const { productos } = req.body;
      const usuario = req.usuario;

      if (!usuario) {
        return res.status(401).json({ error: "Usuario no autenticado" });
      }

      if (!productos || productos.length === 0) {
        return res.status(400).json({ error: "Debe enviar productos para crear un pedido" });
      }

      let total = 0;

      // Calcular el total del pedido
      for (const item of productos) {
        const producto = await Producto.findByPk(item.productoId);
        if (!producto) {
          return res.status(404).json({ error: `Producto con ID ${item.productoId} no encontrado` });
        }
        total += producto.precio * item.cantidad;
      }

      // Crear el pedido
      const pedido = await Pedido.create({
        usuarioId: usuario.id,
        total,
        estado: "pendiente"
      });

      // Registrar los productos dentro del pedido
      for (const item of productos) {
        await PedidoProducto.create({
          pedidoId: pedido.id,
          productoId: item.productoId,
          cantidad: item.cantidad
        });
      }

      // Consultar pedido completo con sus productos
      const pedidoCompleto = await Pedido.findByPk(pedido.id, {
        include: [{ model: Producto }]
      });

      res.status(201).json({
        mensaje: "Pedido creado correctamente",
        pedido: pedidoCompleto
      });

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  //  Listar pedidos
  async listar(req, res) {
    try {
      const usuario = req.usuario;
      if (!usuario) {
        return res.status(401).json({ error: "Usuario no autenticado" });
      }

      let pedidos;

      if (usuario.rol === "admin") {
        // El administrador puede ver todos los pedidos
        pedidos = await Pedido.findAll({
          include: [{ model: Producto }]
        });
      } else {
        // El cliente solo ve los suyos
        pedidos = await Pedido.findAll({
          where: { usuarioId: usuario.id },
          include: [{ model: Producto }]
        });
      }

      res.json(pedidos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};
