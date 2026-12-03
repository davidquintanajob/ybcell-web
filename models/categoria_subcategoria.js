module.exports = (sequelize, DataTypes) => {
  const CategoriaSubcategoria = sequelize.define(
    'CategoriaSubcategoria',
    {
      id_categoria_padre: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
          model: 'categorias',
          key: 'id_categoria'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      id_subcategoria: {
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
      tableName: 'categoria_subcategoria',
      timestamps: true,
      indexes: [
        {
          unique: true,
          fields: ['id_categoria_padre', 'id_subcategoria']
        }
      ]
    }
  );

  return CategoriaSubcategoria;
};
