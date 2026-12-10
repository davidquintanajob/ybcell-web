module.exports = (sequelize, DataTypes) => {
  const Vendedor = sequelize.define(
    'Vendedor',
    {
      id_vendedor: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      nombre: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      num_telefono: {
        type: DataTypes.STRING,
        allowNull: false
      },
      url: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      is_oficial: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      }
    },
    {
      tableName: 'vendedores',
      timestamps: true
    }
  );

  return Vendedor;
};
