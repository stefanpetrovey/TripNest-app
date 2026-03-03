module.exports = (sequelize, DataTypes) => {
  const Photos = sequelize.define("Photos", {
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    roomId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Rooms',
        key: 'id'
      }
    }
  });

  Photos.associate = (models) => {
    Photos.belongsTo(models.Rooms, {
      foreignKey: "roomId",
      onDelete: "CASCADE",
    });
  };

  return Photos;
};