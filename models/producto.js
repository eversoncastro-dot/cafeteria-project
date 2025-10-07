module.exports = (sequelize, DataTypes) => {
  const Producto = sequelize.define("Producto", {
    nombre: DataTypes.STRING,
    descripcion: DataTypes.STRING,
    precio: DataTypes.DECIMAL,
    stock: DataTypes.INTEGER
  });

  Producto.associate = (models) => {
    Producto.belongsToMany(models.Pedido, {
      through: models.PedidoProducto,
      foreignKey: "productoId",
      otherKey: "pedidoId"
    });
  };

  return Producto;
};
