module.exports = (sequelize, DataTypes) => {
  const Amenities = sequelize.define("Amenities", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    photo: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  });

  Amenities.associate = (models) => {
    Amenities.belongsToMany(models.Rooms, {
      through: "RoomAmenities", //
      foreignKey: "amenityId",
    });
  };

  return Amenities;
};