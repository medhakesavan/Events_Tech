const User = require('../models/User');
const Event = require('../models/Event');
const slugify = require('slugify');

const generateSlug = (title) => {
  return title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') + '-' + Math.random().toString(36).substring(2, 7);
};

// @desc    Create new event
// @route   POST /api/events
const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, location, isOnline, isPaid, ticketPrice, maxSeats } = req.body;
    const slug = generateSlug(title);
    
    // Default cover image if not provided?
    const coverImage = req.body.coverImage || '';

    const event = await Event.create({
      title,
      description,
      date,
      time,
      location,
      isOnline,
      coverImage,
      host: req.user._id,
      hostName: req.user.name,
      hostImage: req.user.profileImage,
      hostBio: req.user.bio,
      isPaid,
      ticketPrice,
      maxSeats,
      seatsLeft: maxSeats,
      slug
    });

    res.status(201).json({ success: true, data: event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all events (Public or with filters)
// @route   GET /api/events
const getEvents = async (req, res) => {
  try {
    const events = await Event.find({}).sort({ date: 1 });
    res.json({ success: true, data: events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get event by slug
// @route   GET /api/events/:slug
const getEventBySlug = async (req, res) => {
  try {
    const event = await Event.findOne({ slug: req.params.slug }).populate('host', 'name email profileImage bio');
    if (event) {
      res.json({ success: true, data: event });
    } else {
      res.status(404).json({ success: false, message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    
    if (event.host.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'User not authorized to edit this event' });
    }

    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: updatedEvent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });

    if (event.host.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'User not authorized to delete this event' });
    }

    await Event.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Event removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get host's events
// @route   GET /api/events/my-events
const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ host: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createEvent, getEvents, getEventBySlug, updateEvent, deleteEvent, getMyEvents };
