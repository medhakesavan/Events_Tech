const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['confirmed', 'waitlisted', 'cancelled'], default: 'confirmed' },
  ticketType: { type: String, enum: ['free', 'paid'], default: 'free' },
  paymentStatus: { type: String, enum: ['pending', 'completed', 'none'], default: 'none' },
  stripeSessionId: { type: String, default: '' },
  ticketId: { type: String, unique: true, required: true }, // e.g., EVTLY-RSVP-12345
  qrCode: { type: String, default: '' }, // Data URL
  checkedIn: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Ticket', ticketSchema);
