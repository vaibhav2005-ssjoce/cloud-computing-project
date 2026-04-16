const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  type: { type: String, required: true }, // e.g., 'Single', 'Double', 'Suite'
  price: { type: Number, required: true },
  description: { type: String },
  amenities: [String],
  image: { type: String }, // URL from Cloudinary (STaaS)
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);
