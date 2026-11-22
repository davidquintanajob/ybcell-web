/* models/imagene.js */
module.exports = (sequelize, DataTypes) => {
  const Imagene = sequelize.define(
    'Imagene',
    {
      id_imagen: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      // URL de la imagen dentro de /fotos (no puede ser null)
      imagen: {
        type: DataTypes.STRING,
        allowNull: false
      },
      // FK -> productos.id_producto
      id_producto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'productos',
          key: 'id_producto'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      }
    },
    {
      tableName: 'imagenes',
      timestamps: true
    }
  );

  return Imagene;
};