module.exports = (sequelize, DataTypes) => {
  const VendedorCategoria = sequelize.define(
    'VendedorCategoria',
    {
      id_vendedor: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
          model: 'vendedores',
          key: 'id_vendedor'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      id_categoria: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
          model: 'categorias',
          key: 'id_categoria'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      }
    },
    {
      tableName: 'vendedor_categoria',
      timestamps: true
    }
  );

  return VendedorCategoria;
};
