const express = require('express');
const multer = require('multer');
const { 
  getRooms, 
  getRoomById, 
  createRoom, 
  updateRoom, 
  deleteRoom 
} = require('../controllers/roomController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

const upload = multer({ dest: 'uploads/' });

router.get('/', getRooms);
router.get('/:id', getRoomById);
router.post('/', protect, admin, upload.single('image'), createRoom);
router.put('/:id', protect, admin, upload.single('image'), updateRoom);
router.delete('/:id', protect, admin, deleteRoom);

module.exports = router;
