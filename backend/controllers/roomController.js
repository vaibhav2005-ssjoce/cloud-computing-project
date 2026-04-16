const Room = require('../models/Room');
const cloudinary = require('../config/cloudinary');

const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({});
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (room) res.json(room);
    else res.status(404).json({ message: 'Room not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createRoom = async (req, res) => {
  const { roomNumber, type, price, description, amenities } = req.body;
  try {
    let imageUrl = '';
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'hotel_rooms',
      });
      imageUrl = result.secure_url;
    }

    const room = new Room({
      roomNumber,
      type,
      price,
      description,
      amenities: JSON.parse(amenities || '[]'),
      image: imageUrl,
    });

    const createdRoom = await room.save();
    res.status(201).json(createdRoom);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found' });

    room.roomNumber = req.body.roomNumber || room.roomNumber;
    room.type = req.body.type || room.type;
    room.price = req.body.price || room.price;
    room.description = req.body.description || room.description;
    room.amenities = req.body.amenities ? JSON.parse(req.body.amenities) : room.amenities;
    room.isAvailable = req.body.isAvailable !== undefined ? req.body.isAvailable : room.isAvailable;

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'hotel_rooms',
      });
      room.image = result.secure_url;
    }

    const updatedRoom = await room.save();
    res.json(updatedRoom);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (room) {
      await room.deleteOne();
      res.json({ message: 'Room removed' });
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRooms, getRoomById, createRoom, updateRoom, deleteRoom };
