const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  location: { type: String, required: true }, // URL or Address
  isOnline: { type: Boolean, default: false },
  coverImage: { type: String, default: '' },
  host: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  hostName: { type: String, required: true },
  hostImage: { type: String, default: '' },
  hostBio: { type: String, default: '' },
  isPaid: { type: Boolean, default: false },
  ticketPrice: { type: Number, default: 0 },
  maxSeats: { type: Number, default: 0 }, // 0 means unlimited
  seatsLeft: { type: Number, default: 0 },
  waitlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  slug: { type: String, unique: true, required: true }, // for unique public URL
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);
