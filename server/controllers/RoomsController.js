const { Rooms } = require("../models");

const getAllRooms = async (req, res) => {
  try {
    const listOfRooms = await Rooms.findAll();
    res.json(listOfRooms);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

const createRoom = async (req, res) => {
  try {
    const newRoom = await Rooms.create({
      title: req.body.title,
      rating: req.body.rating,
      address: req.body.address,
      overview: req.body.overview,
      price: req.body.price,
      numberOfAdults: req.body.numberOfAdults,
      numberOfChildren: req.body.numberOfChildren,
      available: req.body.available,
    });
    res.json(newRoom);
  } catch (err) {
    console.error("Create room error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

const getRoomById = async (req, res) => {
  try {
    const id = req.params.id;
    const room = await Rooms.findByPk(id);
    
    if (!room) {
      return res.status(404).json({ error: "Room not found" });
    }
    
    res.json(room);
  } catch (err) {
    console.error("Get room error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

const updateRoom = async (req, res) => {
  try {
    const id = req.params.id; 
    await Rooms.update(req.body, { where: { id } }); 
    res.json({ message: "Room updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

const deleteRoom = async (req, res) => {
  try {
    const roomId = req.params.id;
    await Rooms.destroy({ where: { id: roomId } });
    res.json({ message: "Room deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = {
  getAllRooms,
  createRoom,
  getRoomById,
  updateRoom,
  deleteRoom,
};