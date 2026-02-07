module.exports = (DataTypes) => ({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  shipment_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'shipments',
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  event_type: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  location: DataTypes.STRING(255),
  description: DataTypes.TEXT,
  event_time: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});
