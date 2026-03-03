module.exports = (sequelize, DataTypes) => {
  const Rooms = sequelize.define("Rooms", {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    rating: {
      type: DataTypes.DECIMAL(2, 1),
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    overview: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    numberOfAdults: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    numberOfChildren: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    available: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  });

  Rooms.associate = (models) => {

    Rooms.belongsToMany(models.Amenities, {
      through: "RoomAmenities",
      foreignKey: "roomId",
    });

    Rooms.hasMany(models.Highlights, {
      foreignKey: "roomId",
      onDelete: "CASCADE",
    });

    Rooms.hasMany(models.Photos, {
      foreignKey: "roomId",
      onDelete: "CASCADE",
    });
  };

  return Rooms;
};