"use strict";
module.exports = (sequelize, DataTypes) => {
  const PedidoProducto = sequelize.define("PedidoProducto", {
    pedidoId: DataTypes.INTEGER,
    productoId: DataTypes.INTEGER,
    cantidad: DataTypes.INTEGER
  });

  PedidoProducto.associate = function (models) {
    PedidoProducto.belongsTo(models.Pedido, { foreignKey: "pedidoId" });
    PedidoProducto.belongsTo(models.Producto, { foreignKey: "productoId" });
  };

  return PedidoProducto;
};
