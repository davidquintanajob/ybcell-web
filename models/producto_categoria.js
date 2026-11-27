module.exports = (sequelize, DataTypes) => {
  const ProductoCategoria = sequelize.define(
    'ProductoCategoria',
    {
      id_producto_categoria: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      id_producto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'productos',
          key: 'id_producto'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      id_categoria: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'categorias',
          key: 'id_categoria'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      }
    },
    {
      tableName: 'producto_categoria',
      timestamps: true,
      indexes: [
        {
          unique: true,
          fields: ['id_producto', 'id_categoria']
        }
      ]
    }
  );

  return ProductoCategoria;
};
