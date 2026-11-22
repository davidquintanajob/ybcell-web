/* models/disponible_tienda.js */
module.exports = (sequelize, DataTypes) => {
  const DisponibleTienda = sequelize.define(
    'DisponibleTienda',
    {
      id_disponible_tienda: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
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
      },
      // Referencia externa a la API de tienda (dato externo, no FK local)
      id_servicio_tienda: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      estado: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'No Visible',
        validate: {
          isIn: {
            args: [['Disponible', 'Agotado', 'No Visible']],
            msg: 'El estado debe ser "Disponible", "Agotado" o "No Visible"'
          }
        }
      },
      en_oferta: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
      }
    },
    {
      tableName: 'disponible_tienda',
      timestamps: true
    }
  );

  return DisponibleTienda;
};