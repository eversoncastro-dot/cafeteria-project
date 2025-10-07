const { Producto } = require("../../models");

module.exports = {
  // Listar todos los productos
  async listar(req, res) {
    try {
      const productos = await Producto.findAll();
      res.json(productos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Crear nuevo producto
  async crear(req, res) {
    try {
      const { nombre, descripcion, precio, stock } = req.body;
      const producto = await Producto.create({ nombre, descripcion, precio, stock });
      res.status(201).json({ mensaje: "Producto creado correctamente", producto });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Actualizar producto existente
  async actualizar(req, res) {
    try {
      const { id } = req.params;
      const { nombre, descripcion, precio, stock } = req.body;
      const producto = await Producto.findByPk(id);

      if (!producto) return res.status(404).json({ error: "Producto no encontrado" });

      await producto.update({ nombre, descripcion, precio, stock });
      res.json({ mensaje: "Producto actualizado correctamente", producto });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Eliminar producto
  async eliminar(req, res) {
    try {
      const { id } = req.params;
      const producto = await Producto.findByPk(id);

      if (!producto) return res.status(404).json({ error: "Producto no encontrado" });

      await producto.destroy();
      res.json({ mensaje: "Producto eliminado correctamente" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

