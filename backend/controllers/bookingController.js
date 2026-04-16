const Booking = require('../models/Booking');
const Room = require('../models/Room');

const createBooking = async (req, res) => {
  const { room: roomId, checkIn, checkOut, totalPrice } = req.body;
  try {
    const room = await Room.findById(roomId);
    if (!room || !room.isAvailable) {
      return res.status(400).json({ message: 'Room not available' });
    }

    const booking = new Booking({
      user: req.user._id,
      room: roomId,
      checkIn,
      checkOut,
      totalPrice,
    });

    const savedBooking = await booking.save();
    // Mark room as unavailable (optional, could depend on status)
    // room.isAvailable = false;
    // await room.save();

    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('room');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).populate('user').populate('room');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (booking) {
      booking.status = req.body.status || booking.status;
      const updatedBooking = await booking.save();

      // If approved, maybe update room availability
      if (updatedBooking.status === 'approved') {
        const room = await Room.findById(updatedBooking.room);
        room.isAvailable = false;
        await room.save();
      } else if (updatedBooking.status === 'cancelled') {
        const room = await Room.findById(updatedBooking.room);
        room.isAvailable = true;
        await room.save();
      }

      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getAllBookings, updateBookingStatus };
