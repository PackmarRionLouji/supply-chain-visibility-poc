module.exports = (DataTypes) => ({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  tracking_number: {
    type: DataTypes.STRING(100),
    unique: true,
    allowNull: false,
  },
  carrier: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  origin: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  destination: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  current_location: DataTypes.STRING(255),
  status: {
    type: DataTypes.STRING(50),
    allowNull: false,
    defaultValue: 'in_transit',
  },
  estimated_delivery: DataTypes.DATE,
  actual_delivery: DataTypes.DATE,
  eta_confidence: DataTypes.DECIMAL(3, 2),
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});
