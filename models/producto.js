/* models/producto.js */
module.exports = (sequelize, DataTypes) => {
  const Producto = sequelize.define(
    'Producto',
    {
      id_producto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      // Referencia externa a la API de Abacus (no es FK local, es un dato externo)
      id_servicio_abacus: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      // URL relativa dentro de /fotos, ej: "/fotos/producto-123.jpg"
      main_image: {
        type: DataTypes.STRING,
        allowNull: true
      },
      descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
      }
    },
    {
      tableName: 'productos',
      timestamps: true
    }
  );

  return Producto;
};