const express = require('express');
const { 
  createBooking, 
  getMyBookings, 
  getAllBookings, 
  updateBookingStatus 
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/', protect, admin, getAllBookings);
router.put('/:id/status', protect, admin, updateBookingStatus);

module.exports = router;
