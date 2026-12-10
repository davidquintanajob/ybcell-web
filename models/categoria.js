module.exports = (sequelize, DataTypes) => {
  const Categoria = sequelize.define(
    'Categoria',
    {
      id_categoria: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      comision: {
        type: DataTypes.DOUBLE,
        allowNull: true,
        defaultValue: null,
        validate: {
          min: 0
        }
      }
    },
    {
      tableName: 'categorias',
      timestamps: true
    }
  );

  return Categoria;
};
