"use strict";
module.exports = (sequelize, DataTypes) => {
  const Pedido = sequelize.define("Pedido", {
    usuarioId: DataTypes.INTEGER,
    total: DataTypes.FLOAT,
    estado: DataTypes.STRING
  });

  Pedido.associate = function (models) {
    Pedido.belongsTo(models.Usuario, { foreignKey: "usuarioId" });
    Pedido.belongsToMany(models.Producto, {
      through: models.PedidoProducto,
      foreignKey: "pedidoId"
    });
  };

  return Pedido;
};
