module.exports = (sequelize, DataTypes) => {
  const Highlights = sequelize.define("Highlights", {
    text: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    photo: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    roomId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Rooms',
        key: 'id'
      }
    }
  });

  Highlights.associate = (models) => {
    Highlights.belongsTo(models.Rooms, {
      foreignKey: "roomId",
      onDelete: "CASCADE",
    });
  };

  return Highlights;
};